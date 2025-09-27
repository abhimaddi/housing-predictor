"use client"

import { useState, useEffect } from "react"
import { MarketTrendsChart } from "@/components/market-trends-chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { enhancedPredictionService } from "@/lib/enhanced-prediction"
import { MarketTrends } from "@/lib/types"
import { TrendingUp, TrendingDown, Home, MapPin, Calendar, BarChart3, RefreshCw } from "lucide-react"

export default function MarketAnalysisPage() {
  const [marketAnalysis, setMarketAnalysis] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [selectedCity, setSelectedCity] = useState("Blacksburg")
  const [selectedState, setSelectedState] = useState("VA")

  const loadMarketAnalysis = async () => {
    setIsLoading(true)
    try {
      const analysis = await enhancedPredictionService.getMarketAnalysis(selectedCity, selectedState)
      setMarketAnalysis(analysis)
    } catch (error) {
      console.error('Error loading market analysis:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadMarketAnalysis()
  }, [selectedCity, selectedState])

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getMarketTemperatureColor = (temperature: string) => {
    switch (temperature) {
      case 'hot': return 'bg-red-100 text-red-800 border-red-200'
      case 'warm': return 'bg-orange-100 text-orange-800 border-orange-200'
      case 'cool': return 'bg-blue-100 text-blue-800 border-blue-200'
      case 'cold': return 'bg-gray-100 text-gray-800 border-gray-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const getMarketInsightIcon = (riskLevel: string) => {
    switch (riskLevel) {
      case 'low': return <TrendingUp className="h-4 w-4 text-green-600" />
      case 'medium': return <BarChart3 className="h-4 w-4 text-yellow-600" />
      case 'high': return <TrendingDown className="h-4 w-4 text-red-600" />
      default: return <BarChart3 className="h-4 w-4 text-gray-600" />
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold text-primary text-balance">Market Analysis</h1>
          <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
            Loading comprehensive market data and trends...
          </p>
        </div>
        <div className="flex justify-center">
          <RefreshCw className="h-8 w-8 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary text-balance">Market Analysis</h1>
        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
          Comprehensive real estate market insights and trends for informed decision making.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mt-6">
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Blacksburg">Blacksburg</SelectItem>
              <SelectItem value="Christiansburg">Christiansburg</SelectItem>
              <SelectItem value="Radford">Radford</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedState} onValueChange={setSelectedState}>
            <SelectTrigger className="w-20">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="VA">VA</SelectItem>
            </SelectContent>
          </Select>
          
          <Button onClick={loadMarketAnalysis} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
        </div>
      </div>

      {marketAnalysis && (
        <>
          {/* Market Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Median Price
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">
                  {formatCurrency(marketAnalysis.trends.medianPrice)}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {selectedCity}, {selectedState}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <TrendingUp className="h-4 w-4" />
                  Price Change
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className={`text-3xl font-bold flex items-center gap-1 ${
                  marketAnalysis.trends.priceChangePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {marketAnalysis.trends.priceChangePercent >= 0 ? (
                    <TrendingUp className="h-6 w-6" />
                  ) : (
                    <TrendingDown className="h-6 w-6" />
                  )}
                  {Math.abs(marketAnalysis.trends.priceChangePercent).toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {formatCurrency(Math.abs(marketAnalysis.trends.priceChange))} change
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Home className="h-4 w-4" />
                  Active Listings
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">
                  {marketAnalysis.trends.inventoryCount}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Properties available
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Days on Market
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">
                  {marketAnalysis.trends.daysOnMarket}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  Average listing time
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Market Status and Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Market Status
                </CardTitle>
                <CardDescription>Current market conditions and temperature</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Market Temperature</span>
                  <Badge className={getMarketTemperatureColor(marketAnalysis.trends.marketTemperature)}>
                    {marketAnalysis.trends.marketTemperature.toUpperCase()}
                  </Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Price per Sq Ft</span>
                  <span className="font-semibold">${marketAnalysis.trends.pricePerSqFt}</span>
                </div>
                
                <div className="p-4 bg-secondary rounded-lg">
                  <h4 className="font-semibold mb-2">Market Recommendation</h4>
                  <p className="text-sm text-muted-foreground">
                    {marketAnalysis.recommendation}
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Market Insights
                </CardTitle>
                <CardDescription>Analysis and risk assessment</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Risk Level</span>
                  <div className="flex items-center gap-2">
                    {getMarketInsightIcon(marketAnalysis.insights.riskLevel)}
                    <span className="font-semibold capitalize">{marketAnalysis.insights.riskLevel}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold text-sm">Key Factors</h4>
                  <div className="space-y-1">
                    {marketAnalysis.insights.keyFactors.map((factor: string, index: number) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        {factor}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Charts */}
          <MarketTrendsChart 
            marketTrends={marketAnalysis.trends}
            futurePredictions={[]}
            comparableProperties={[]}
          />
        </>
      )}
    </div>
  )
}
