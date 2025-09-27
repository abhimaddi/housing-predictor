import { Matrix } from 'ml-matrix'
import { SimpleLinearRegression } from 'ml-regression'
import { FuturePrediction, ZillowProperty, MarketTrends } from './types'

// Historical data for training the prediction model
interface HistoricalDataPoint {
  date: string
  price: number
  sqft: number
  bedrooms: number
  bathrooms: number
  distanceToVT: number
  marketIndex: number
}

// Generate synthetic historical data for training
const generateHistoricalData = (): HistoricalDataPoint[] => {
  const data: HistoricalDataPoint[] = []
  const startDate = new Date('2020-01-01')
  
  for (let i = 0; i < 48; i++) { // 4 years of monthly data
    const date = new Date(startDate)
    date.setMonth(date.getMonth() + i)
    
    // Simulate market growth and seasonal patterns
    const basePrice = 250000
    const marketGrowth = i * 500 // $500 per month growth
    const seasonalAdjustment = Math.sin((i / 12) * 2 * Math.PI) * 5000 // Seasonal variation
    const randomVariation = (Math.random() - 0.5) * 10000 // Random market fluctuations
    
    data.push({
      date: date.toISOString().split('T')[0],
      price: Math.max(200000, basePrice + marketGrowth + seasonalAdjustment + randomVariation),
      sqft: 1500 + Math.random() * 1000,
      bedrooms: 2 + Math.floor(Math.random() * 3),
      bathrooms: 1 + Math.floor(Math.random() * 2),
      distanceToVT: Math.random() * 10,
      marketIndex: 100 + i * 0.5 + Math.random() * 10
    })
  }
  
  return data
}

export class FuturePricePredictor {
  private historicalData: HistoricalDataPoint[]
  private priceRegression: SimpleLinearRegression | null = null
  private marketRegression: SimpleLinearRegression | null = null

  constructor() {
    this.historicalData = generateHistoricalData()
    this.trainModels()
  }

  private trainModels() {
    // Train price prediction model
    const priceData = this.historicalData.map((point, index) => ({
      x: index,
      y: point.price
    }))
    
    this.priceRegression = new SimpleLinearRegression(
      priceData.map(d => d.x),
      priceData.map(d => d.y)
    )

    // Train market index model
    const marketData = this.historicalData.map((point, index) => ({
      x: index,
      y: point.marketIndex
    }))
    
    this.marketRegression = new SimpleLinearRegression(
      marketData.map(d => d.x),
      marketData.map(d => d.y)
    )
  }

  // Predict future prices for a property
  predictFuturePrices(
    property: Partial<ZillowProperty>,
    marketTrends: MarketTrends,
    months: number = 12
  ): FuturePrediction[] {
    if (!this.priceRegression || !this.marketRegression) {
      throw new Error('Models not trained')
    }

    const predictions: FuturePrediction[] = []
    const currentPrice = property.price || 300000
    const currentMarketIndex = marketTrends.medianPrice / 1000 // Normalize market index

    for (let i = 1; i <= months; i++) {
      // Predict market trend
      const futureMarketIndex = this.marketRegression.predict(this.historicalData.length + i)
      const marketTrendFactor = (futureMarketIndex - currentMarketIndex) / currentMarketIndex

      // Predict base price trend
      const futurePriceIndex = this.historicalData.length + i
      const predictedBasePrice = this.priceRegression.predict(futurePriceIndex)
      const priceTrendFactor = (predictedBasePrice - this.historicalData[this.historicalData.length - 1].price) / this.historicalData[this.historicalData.length - 1].price

      // Calculate seasonal adjustment
      const seasonalMonth = (i % 12) + 1
      const seasonalAdjustment = this.calculateSeasonalAdjustment(seasonalMonth)

      // Calculate economic factors (simplified)
      const economicFactors = this.calculateEconomicFactors(i, marketTrends)

      // Calculate location growth factor
      const locationGrowth = this.calculateLocationGrowth(property, i)

      // Combine all factors
      const totalGrowthFactor = marketTrendFactor + priceTrendFactor + seasonalAdjustment + economicFactors + locationGrowth
      const predictedPrice = currentPrice * (1 + totalGrowthFactor)

      // Calculate confidence based on data quality and prediction horizon
      const confidence = Math.max(0.3, Math.min(0.9, 1 - (i / months) * 0.5))

      predictions.push({
        months: i,
        predictedPrice: Math.round(predictedPrice),
        confidence: Math.round(confidence * 100) / 100,
        factors: {
          marketTrend: Math.round(marketTrendFactor * 100) / 100,
          seasonalAdjustment: Math.round(seasonalAdjustment * 100) / 100,
          economicFactors: Math.round(economicFactors * 100) / 100,
          locationGrowth: Math.round(locationGrowth * 100) / 100
        }
      })
    }

    return predictions
  }

  private calculateSeasonalAdjustment(month: number): number {
    // Real estate typically peaks in spring/summer, dips in winter
    const seasonalPattern = [
      0.02, 0.03, 0.04, 0.05, 0.04, 0.03, // Jan-Jun
      0.02, 0.01, 0.00, -0.01, -0.02, -0.01 // Jul-Dec
    ]
    return seasonalPattern[month - 1] || 0
  }

  private calculateEconomicFactors(monthsAhead: number, marketTrends: MarketTrends): number {
    // Simplified economic factor calculation
    const baseGrowth = marketTrends.priceChangePercent / 100 / 12 // Monthly growth rate
    const uncertaintyFactor = Math.random() * 0.02 - 0.01 // Random economic uncertainty
    return baseGrowth + uncertaintyFactor
  }

  private calculateLocationGrowth(property: Partial<ZillowProperty>, monthsAhead: number): number {
    // Calculate location-specific growth based on distance to VT and property type
    let locationGrowth = 0
    
    if (property.distanceToVT !== undefined) {
      // Properties closer to VT campus tend to appreciate faster
      const proximityFactor = Math.max(0, (10 - property.distanceToVT) / 10) * 0.01
      locationGrowth += proximityFactor
    }

    if (property.propertyType === 'House') {
      locationGrowth += 0.005 // Houses typically appreciate better than condos
    }

    return locationGrowth * (monthsAhead / 12) // Scale by time
  }

  // Get market insights for a specific area
  getMarketInsights(marketTrends: MarketTrends): {
    recommendation: string
    riskLevel: 'low' | 'medium' | 'high'
    keyFactors: string[]
  } {
    const insights = {
      recommendation: '',
      riskLevel: 'medium' as 'low' | 'medium' | 'high',
      keyFactors: [] as string[]
    }

    // Analyze market temperature
    if (marketTrends.marketTemperature === 'hot') {
      insights.recommendation = 'Market is hot - consider acting quickly but be cautious of overpaying'
      insights.riskLevel = 'high'
      insights.keyFactors.push('High competition', 'Rising prices', 'Low inventory')
    } else if (marketTrends.marketTemperature === 'cool') {
      insights.recommendation = 'Market is cooling - good time to negotiate and take your time'
      insights.riskLevel = 'low'
      insights.keyFactors.push('More inventory', 'Better negotiating power', 'Stable prices')
    } else {
      insights.recommendation = 'Market is balanced - good time to buy with moderate competition'
      insights.riskLevel = 'medium'
      insights.keyFactors.push('Balanced market', 'Moderate competition', 'Steady growth')
    }

    // Analyze price trends
    if (marketTrends.priceChangePercent > 5) {
      insights.keyFactors.push('Strong price appreciation')
    } else if (marketTrends.priceChangePercent < -2) {
      insights.keyFactors.push('Price decline trend')
    }

    // Analyze inventory
    if (marketTrends.inventoryCount < 20) {
      insights.keyFactors.push('Low inventory - limited options')
    } else if (marketTrends.inventoryCount > 50) {
      insights.keyFactors.push('High inventory - many options available')
    }

    return insights
  }
}

// Export a singleton instance
export const futurePricePredictor = new FuturePricePredictor()
