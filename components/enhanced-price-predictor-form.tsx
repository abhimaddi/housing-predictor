"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { 
  PredictionInputs, 
  EnhancedPredictionResult, 
  FuturePrediction,
  MarketTrends 
} from "@/lib/types"
import { enhancedPredictionService } from "@/lib/enhanced-prediction"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { TrendingUp, TrendingDown, MapPin, Calendar, Home, Building, Building2 } from "lucide-react"

export function EnhancedPricePredictorForm() {
  const [inputs, setInputs] = useState<PredictionInputs>({
    sqft: 1500,
    bedrooms: 3,
    bathrooms: 2,
    distanceToVT: 3,
    propertyType: "House",
    address: "",
    yearBuilt: 2015,
    lotSize: 0.25
  })

  const [prediction, setPrediction] = useState<EnhancedPredictionResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [marketAnalysis, setMarketAnalysis] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("current")

  useEffect(() => {
    // Load market analysis on component mount
    loadMarketAnalysis()
  }, [])

  const loadMarketAnalysis = async () => {
    try {
      const analysis = await enhancedPredictionService.getMarketAnalysis()
      setMarketAnalysis(analysis)
    } catch (error) {
      console.error('Error loading market analysis:', error)
    }
  }

  const handlePredict = async () => {
    setIsLoading(true)
    try {
      const result = await enhancedPredictionService.getEnhancedPrediction(inputs)
      setPrediction(result)
    } catch (error) {
      console.error('Error generating prediction:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
  }

  const getPropertyTypeIcon = (type: string) => {
    switch (type) {
      case 'House': return <Home className="h-4 w-4" />
      case 'Condo': return <Building className="h-4 w-4" />
      case 'Apartment': return <Building2 className="h-4 w-4" />
      default: return <Home className="h-4 w-4" />
    }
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

  return (
    <div className="space-y-8">
      {/* Market Overview */}
      {marketAnalysis && (
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Market Overview - Blacksburg, VA
            </CardTitle>
            <CardDescription>Current market conditions and trends</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {formatCurrency(marketAnalysis.trends.medianPrice)}
                </div>
                <div className="text-sm text-muted-foreground">Median Price</div>
              </div>
              <div className="text-center">
                <div className={`text-2xl font-bold flex items-center justify-center gap-1 ${
                  marketAnalysis.trends.priceChangePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {marketAnalysis.trends.priceChangePercent >= 0 ? (
                    <TrendingUp className="h-5 w-5" />
                  ) : (
                    <TrendingDown className="h-5 w-5" />
                  )}
                  {Math.abs(marketAnalysis.trends.priceChangePercent).toFixed(1)}%
                </div>
                <div className="text-sm text-muted-foreground">Price Change</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">
                  {marketAnalysis.trends.inventoryCount}
                </div>
                <div className="text-sm text-muted-foreground">Active Listings</div>
              </div>
              <div className="text-center">
                <Badge className={getMarketTemperatureColor(marketAnalysis.trends.marketTemperature)}>
                  {marketAnalysis.trends.marketTemperature.toUpperCase()} MARKET
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-primary">Property Details</CardTitle>
            <CardDescription>Enter property information for accurate pricing</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-3">
              <Label className="text-sm font-semibold text-foreground">
                Address (Optional)
              </Label>
              <Input
                placeholder="123 Main St, Blacksburg, VA"
                value={inputs.address || ""}
                onChange={(e) => setInputs(prev => ({ ...prev, address: e.target.value }))}
              />
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold text-foreground">
                Square Footage: {inputs.sqft.toLocaleString()} sq ft
              </Label>
              <Slider
                value={[inputs.sqft]}
                onValueChange={(value) => setInputs(prev => ({ ...prev, sqft: value[0] }))}
                min={500}
                max={4000}
                step={50}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground">Bedrooms: {inputs.bedrooms}</Label>
                <Slider
                  value={[inputs.bedrooms]}
                  onValueChange={(value) => setInputs(prev => ({ ...prev, bedrooms: value[0] }))}
                  min={1}
                  max={6}
                  step={1}
                  className="w-full"
                />
              </div>
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground">Bathrooms: {inputs.bathrooms}</Label>
                <Slider
                  value={[inputs.bathrooms]}
                  onValueChange={(value) => setInputs(prev => ({ ...prev, bathrooms: value[0] }))}
                  min={1}
                  max={4}
                  step={0.5}
                  className="w-full"
                />
              </div>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-semibold text-foreground">Distance to VT: {inputs.distanceToVT} miles</Label>
              <Slider
                value={[inputs.distanceToVT]}
                onValueChange={(value) => setInputs(prev => ({ ...prev, distanceToVT: value[0] }))}
                min={0}
                max={15}
                step={0.5}
                className="w-full"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground">Property Type</Label>
                <Select
                  value={inputs.propertyType}
                  onValueChange={(value) => setInputs(prev => ({ ...prev, propertyType: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="House">House</SelectItem>
                    <SelectItem value="Condo">Condo</SelectItem>
                    <SelectItem value="Apartment">Apartment</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-3">
                <Label className="text-sm font-semibold text-foreground">Year Built</Label>
                <Input
                  type="number"
                  placeholder="2015"
                  value={inputs.yearBuilt || ""}
                  onChange={(e) => setInputs(prev => ({ ...prev, yearBuilt: parseInt(e.target.value) || 2015 }))}
                />
              </div>
            </div>

            <Button
              onClick={handlePredict}
              disabled={isLoading}
              className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
            >
              {isLoading ? "Analyzing..." : "💰 Get Enhanced Prediction"}
            </Button>
          </CardContent>
        </Card>

        {/* Prediction Results */}
        <Card className="border-2">
          <CardHeader>
            <CardTitle className="text-primary">Price Analysis</CardTitle>
            <CardDescription>Current value and future predictions</CardDescription>
          </CardHeader>
          <CardContent>
            {prediction ? (
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="current">Current</TabsTrigger>
                  <TabsTrigger value="future">Future</TabsTrigger>
                  <TabsTrigger value="market">Market</TabsTrigger>
                </TabsList>
                
                <TabsContent value="current" className="space-y-6">
                  <div className="text-center space-y-2">
                    <div className="text-4xl font-bold text-primary">
                      {formatCurrency(prediction.currentPrice)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Confidence: {(prediction.confidence * 100).toFixed(0)}%
                    </div>
                    <Progress value={prediction.confidence * 100} className="w-full" />
                  </div>

                  <div className="space-y-3">
                    <p className="text-center text-muted-foreground">{prediction.explanation}</p>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="bg-secondary p-3 rounded-lg">
                        <div className="font-medium text-secondary-foreground">Size Impact</div>
                        <div className="text-muted-foreground">
                          {prediction.factors.sqftImpact >= 0 ? "+" : ""}{formatCurrency(prediction.factors.sqftImpact)}
                        </div>
                      </div>
                      <div className="bg-secondary p-3 rounded-lg">
                        <div className="font-medium text-secondary-foreground">Location Impact</div>
                        <div className="text-muted-foreground">
                          {prediction.factors.locationImpact >= 0 ? "+" : ""}{formatCurrency(prediction.factors.locationImpact)}
                        </div>
                      </div>
                      <div className="bg-secondary p-3 rounded-lg">
                        <div className="font-medium text-secondary-foreground">Market Impact</div>
                        <div className="text-muted-foreground">
                          {prediction.factors.marketImpact >= 0 ? "+" : ""}{formatCurrency(prediction.factors.marketImpact)}
                        </div>
                      </div>
                      <div className="bg-secondary p-3 rounded-lg">
                        <div className="font-medium text-secondary-foreground">Type Impact</div>
                        <div className="text-muted-foreground">
                          {prediction.factors.typeImpact >= 0 ? "+" : ""}{formatCurrency(prediction.factors.typeImpact)}
                        </div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="future" className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Future Price Predictions</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={prediction.futurePredictions.slice(0, 12)}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="months" />
                          <YAxis tickFormatter={(value) => `$${(value/1000).toFixed(0)}k`} />
                          <Tooltip formatter={(value) => [formatCurrency(value as number), 'Predicted Price']} />
                          <Line 
                            type="monotone" 
                            dataKey="predictedPrice" 
                            stroke="#8884d8" 
                            strokeWidth={2}
                            dot={{ fill: '#8884d8', strokeWidth: 2, r: 4 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-secondary rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {formatCurrency(prediction.futurePredictions[11]?.predictedPrice || 0)}
                        </div>
                        <div className="text-sm text-muted-foreground">1 Year Prediction</div>
                      </div>
                      <div className="text-center p-3 bg-secondary rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {formatCurrency(prediction.futurePredictions[23]?.predictedPrice || 0)}
                        </div>
                        <div className="text-sm text-muted-foreground">2 Year Prediction</div>
                      </div>
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="market" className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Market Analysis</h3>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-secondary rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {formatCurrency(prediction.marketTrends.medianPrice)}
                        </div>
                        <div className="text-sm text-muted-foreground">Median Price</div>
                      </div>
                      <div className="p-4 bg-secondary rounded-lg">
                        <div className="text-2xl font-bold text-primary">
                          {prediction.marketTrends.daysOnMarket}
                        </div>
                        <div className="text-sm text-muted-foreground">Days on Market</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold">Comparable Properties</h4>
                      <div className="space-y-2">
                        {prediction.comparableProperties.slice(0, 3).map((prop, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                            <div className="flex items-center gap-2">
                              {getPropertyTypeIcon(prop.propertyType)}
                              <span className="text-sm">{prop.squareFeet} sq ft</span>
                              <span className="text-sm text-muted-foreground">
                                {prop.bedrooms}bd {prop.bathrooms}ba
                              </span>
                            </div>
                            <div className="font-semibold">
                              {formatCurrency(prop.price)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            ) : (
              <div className="text-center py-12 text-muted-foreground">
                <div className="text-6xl mb-4">🏠</div>
                <p>Enter property details and click "Get Enhanced Prediction" to see your analysis</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
