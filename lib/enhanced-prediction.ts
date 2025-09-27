import { zillowAPI } from './zillow-api'
import { futurePricePredictor } from './future-prediction'
import { 
  PredictionInputs, 
  EnhancedPredictionResult, 
  ZillowProperty, 
  MarketTrends,
  FuturePrediction 
} from './types'

export class EnhancedPredictionService {
  // Get comprehensive prediction with real-time data and future forecasts
  async getEnhancedPrediction(inputs: PredictionInputs): Promise<EnhancedPredictionResult> {
    try {
      // Get market trends for the area
      const marketTrends = await zillowAPI.getMarketTrends('Blacksburg', 'VA')
      
      // Search for comparable properties
      const comparableProperties = await zillowAPI.getComparableProperties({
        squareFeet: inputs.sqft,
        bedrooms: inputs.bedrooms,
        bathrooms: inputs.bathrooms,
        propertyType: inputs.propertyType,
        distanceToVT: inputs.distanceToVT
      })

      // Calculate current price using comparable sales
      const currentPrice = this.calculateCurrentPrice(inputs, comparableProperties, marketTrends)
      
      // Generate future predictions
      const futurePredictions = futurePricePredictor.predictFuturePrices(
        {
          price: currentPrice,
          squareFeet: inputs.sqft,
          bedrooms: inputs.bedrooms,
          bathrooms: inputs.bathrooms,
          propertyType: inputs.propertyType,
          distanceToVT: inputs.distanceToVT
        },
        marketTrends,
        24 // 24 months of predictions
      )

      // Calculate impact factors
      const factors = this.calculateImpactFactors(inputs, comparableProperties, marketTrends)
      
      // Generate explanation
      const explanation = this.generateExplanation(inputs, marketTrends, comparableProperties.length)
      
      // Calculate confidence based on data quality
      const confidence = this.calculateConfidence(comparableProperties, marketTrends)

      return {
        currentPrice,
        futurePredictions,
        marketTrends,
        explanation,
        confidence,
        factors,
        comparableProperties: comparableProperties.slice(0, 5) // Top 5 comparables
      }
    } catch (error) {
      console.error('Error in enhanced prediction:', error)
      throw new Error('Failed to generate prediction')
    }
  }

  private calculateCurrentPrice(
    inputs: PredictionInputs, 
    comparables: ZillowProperty[], 
    marketTrends: MarketTrends
  ): number {
    if (comparables.length === 0) {
      // Fallback to market-based calculation
      return this.calculateMarketBasedPrice(inputs, marketTrends)
    }

    // Use comparable sales approach
    const adjustedComparables = comparables.map(comp => {
      let adjustedPrice = comp.price

      // Adjust for square footage
      const sqftDiff = inputs.sqft - comp.squareFeet
      adjustedPrice += sqftDiff * (marketTrends.pricePerSqFt || 150)

      // Adjust for bedrooms
      const bedroomDiff = inputs.bedrooms - comp.bedrooms
      adjustedPrice += bedroomDiff * 15000

      // Adjust for bathrooms
      const bathroomDiff = inputs.bathrooms - comp.bathrooms
      adjustedPrice += bathroomDiff * 10000

      // Adjust for distance to VT
      const distanceDiff = inputs.distanceToVT - this.calculateDistanceToVT(comp)
      adjustedPrice -= distanceDiff * 5000

      return adjustedPrice
    })

    // Calculate weighted average
    const weights = comparables.map((_, index) => 1 / (index + 1)) // Closer comparables get higher weight
    const totalWeight = weights.reduce((sum, weight) => sum + weight, 0)
    
    const weightedPrice = adjustedComparables.reduce((sum, price, index) => {
      return sum + (price * weights[index])
    }, 0) / totalWeight

    return Math.round(weightedPrice)
  }

  private calculateMarketBasedPrice(inputs: PredictionInputs, marketTrends: MarketTrends): number {
    const basePrice = marketTrends.medianPrice || 300000
    const pricePerSqFt = marketTrends.pricePerSqFt || 150
    
    let price = basePrice
    
    // Adjust for size
    price += (inputs.sqft - 1500) * pricePerSqFt
    
    // Adjust for bedrooms
    price += (inputs.bedrooms - 2.5) * 15000
    
    // Adjust for bathrooms
    price += (inputs.bathrooms - 2) * 10000
    
    // Adjust for distance to VT
    price += (5 - inputs.distanceToVT) * 8000
    
    // Adjust for property type
    const typeMultipliers = { House: 1.0, Condo: 0.9, Apartment: 0.85 }
    price *= typeMultipliers[inputs.propertyType as keyof typeof typeMultipliers] || 1.0
    
    return Math.round(price)
  }

  private calculateDistanceToVT(property: ZillowProperty): number {
    // Simplified distance calculation - in production, use proper geocoding
    // For demo purposes, return a random distance
    return Math.random() * 10
  }

  private calculateImpactFactors(
    inputs: PredictionInputs, 
    comparables: ZillowProperty[], 
    marketTrends: MarketTrends
  ) {
    const basePrice = marketTrends.medianPrice || 300000
    const pricePerSqFt = marketTrends.pricePerSqFt || 150
    
    return {
      sqftImpact: Math.round((inputs.sqft - 1500) * pricePerSqFt),
      locationImpact: Math.round((5 - inputs.distanceToVT) * 8000),
      typeImpact: this.calculateTypeImpact(inputs.propertyType, basePrice),
      bedroomImpact: Math.round((inputs.bedrooms - 2.5) * 15000),
      marketImpact: Math.round(marketTrends.priceChange)
    }
  }

  private calculateTypeImpact(propertyType: string, basePrice: number): number {
    const typeMultipliers = { House: 0, Condo: -0.1, Apartment: -0.15 }
    const multiplier = typeMultipliers[propertyType as keyof typeof typeMultipliers] || 0
    return Math.round(basePrice * multiplier)
  }

  private generateExplanation(
    inputs: PredictionInputs, 
    marketTrends: MarketTrends, 
    comparableCount: number
  ): string {
    let explanation = `Based on ${comparableCount} comparable properties in the area`
    
    if (marketTrends.marketTemperature === 'hot') {
      explanation += ' in a competitive market'
    } else if (marketTrends.marketTemperature === 'cool') {
      explanation += ' in a buyer-friendly market'
    }
    
    if (inputs.distanceToVT <= 2) {
      explanation += ' with excellent proximity to Virginia Tech'
    } else if (inputs.distanceToVT >= 6) {
      explanation += ' further from campus'
    }
    
    if (inputs.sqft > 2000) {
      explanation += ' and generous square footage'
    } else if (inputs.sqft < 1200) {
      explanation += ' with compact living space'
    }
    
    if (marketTrends.priceChangePercent > 0) {
      explanation += `. Market is appreciating at ${marketTrends.priceChangePercent.toFixed(1)}% annually`
    }
    
    return explanation
  }

  private calculateConfidence(comparables: ZillowProperty[], marketTrends: MarketTrends): number {
    let confidence = 0.6 // Base confidence
    
    // More comparables = higher confidence
    confidence += Math.min(0.2, comparables.length * 0.04)
    
    // Market data quality affects confidence
    if (marketTrends.medianPrice > 0) confidence += 0.1
    if (marketTrends.inventoryCount > 0) confidence += 0.1
    
    // Recent data is more reliable
    const recentComparables = comparables.filter(comp => 
      comp.daysOnMarket < 30
    )
    confidence += Math.min(0.1, recentComparables.length * 0.02)
    
    return Math.min(0.95, Math.max(0.3, confidence))
  }

  // Get market analysis for the area
  async getMarketAnalysis(city: string = 'Blacksburg', state: string = 'VA') {
    const marketTrends = await zillowAPI.getMarketTrends(city, state)
    const insights = futurePricePredictor.getMarketInsights(marketTrends)
    
    return {
      trends: marketTrends,
      insights,
      recommendation: this.generateMarketRecommendation(marketTrends, insights)
    }
  }

  private generateMarketRecommendation(marketTrends: MarketTrends, insights: any): string {
    if (marketTrends.marketTemperature === 'hot') {
      return 'Market is very active. Consider making competitive offers quickly, but ensure you can afford the property and have financing pre-approved.'
    } else if (marketTrends.marketTemperature === 'cool') {
      return 'Market is more relaxed. You have time to shop around and negotiate. This could be a good opportunity to find deals.'
    } else {
      return 'Market is balanced. Good time to buy with moderate competition. Take time to find the right property and make informed decisions.'
    }
  }
}

// Export a singleton instance
export const enhancedPredictionService = new EnhancedPredictionService()
