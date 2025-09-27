"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { TrendingUp, TrendingDown, Home, Building, Building2, MapPin, Calendar } from "lucide-react"

interface MarketTrendsChartProps {
  marketTrends: {
    medianPrice: number
    priceChange: number
    priceChangePercent: number
    inventoryCount: number
    daysOnMarket: number
    pricePerSqFt: number
    marketTemperature: 'hot' | 'warm' | 'cool' | 'cold'
  }
  futurePredictions?: Array<{
    months: number
    predictedPrice: number
    confidence: number
  }>
  comparableProperties?: Array<{
    propertyType: string
    price: number
    squareFeet: number
    bedrooms: number
    bathrooms: number
  }>
}

export function MarketTrendsChart({ marketTrends, futurePredictions = [], comparableProperties = [] }: MarketTrendsChartProps) {
  // Generate historical data for charts
  const generateHistoricalData = () => {
    const data = []
    const basePrice = marketTrends.medianPrice
    const months = 24
    
    for (let i = 0; i < months; i++) {
      const date = new Date()
      date.setMonth(date.getMonth() - (months - i - 1))
      
      // Simulate historical price movement
      const growthRate = marketTrends.priceChangePercent / 100 / 12 // Monthly growth
      const seasonalAdjustment = Math.sin((i / 12) * 2 * Math.PI) * 0.02 // Seasonal variation
      const randomVariation = (Math.random() - 0.5) * 0.05 // Random fluctuations
      
      const price = basePrice * (1 + (growthRate * i) + seasonalAdjustment + randomVariation)
      
      data.push({
        month: date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' }),
        price: Math.round(price),
        inventory: Math.round(marketTrends.inventoryCount * (1 + Math.sin(i / 6) * 0.3)),
        daysOnMarket: Math.round(marketTrends.daysOnMarket * (1 + Math.cos(i / 8) * 0.2))
      })
    }
    
    return data
  }

  const historicalData = generateHistoricalData()
  
  // Prepare data for property type distribution
  const propertyTypeData = comparableProperties.reduce((acc, prop) => {
    const existing = acc.find(item => item.name === prop.propertyType)
    if (existing) {
      existing.value += 1
    } else {
      acc.push({ name: prop.propertyType, value: 1 })
    }
    return acc
  }, [] as Array<{ name: string; value: number }>)

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#00ff00']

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

  const getPropertyTypeIcon = (type: string) => {
    switch (type) {
      case 'House': return <Home className="h-4 w-4" />
      case 'Condo': return <Building className="h-4 w-4" />
      case 'Apartment': return <Building2 className="h-4 w-4" />
      default: return <Home className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Median Price</p>
                <p className="text-2xl font-bold">{formatCurrency(marketTrends.medianPrice)}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Price Change</p>
                <div className="flex items-center gap-1">
                  {marketTrends.priceChangePercent >= 0 ? (
                    <TrendingUp className="h-4 w-4 text-green-600" />
                  ) : (
                    <TrendingDown className="h-4 w-4 text-red-600" />
                  )}
                  <p className="text-2xl font-bold">
                    {Math.abs(marketTrends.priceChangePercent).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Listings</p>
                <p className="text-2xl font-bold">{marketTrends.inventoryCount}</p>
              </div>
              <Home className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Market Status</p>
                <Badge className={getMarketTemperatureColor(marketTrends.marketTemperature)}>
                  {marketTrends.marketTemperature.toUpperCase()}
                </Badge>
              </div>
              <MapPin className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Charts */}
      <Tabs defaultValue="trends" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="trends">Price Trends</TabsTrigger>
          <TabsTrigger value="inventory">Inventory</TabsTrigger>
          <TabsTrigger value="future">Future Predictions</TabsTrigger>
          <TabsTrigger value="distribution">Property Types</TabsTrigger>
        </TabsList>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Historical Price Trends</CardTitle>
              <CardDescription>24-month price history and market movement</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={historicalData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis tickFormatter={(value) => `$${(value/1000).toFixed(0)}k`} />
                    <Tooltip formatter={(value) => [formatCurrency(value as number), 'Price']} />
                    <Area 
                      type="monotone" 
                      dataKey="price" 
                      stroke="#8884d8" 
                      fill="#8884d8" 
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="inventory" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Inventory Levels</CardTitle>
                <CardDescription>Available properties over time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={historicalData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="inventory" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Days on Market</CardTitle>
                <CardDescription>Average time properties stay listed</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={historicalData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Line type="monotone" dataKey="daysOnMarket" stroke="#ffc658" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="future" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Future Price Predictions</CardTitle>
              <CardDescription>12-month price forecast based on market trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={futurePredictions.slice(0, 12)}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="months" />
                    <YAxis tickFormatter={(value) => `$${(value/1000).toFixed(0)}k`} />
                    <Tooltip formatter={(value) => [formatCurrency(value as number), 'Predicted Price']} />
                    <Line 
                      type="monotone" 
                      dataKey="predictedPrice" 
                      stroke="#8884d8" 
                      strokeWidth={3}
                      dot={{ fill: '#8884d8', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="distribution" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Property Type Distribution</CardTitle>
                <CardDescription>Breakdown of available properties by type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={propertyTypeData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {propertyTypeData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Comparable Properties</CardTitle>
                <CardDescription>Recent sales in the area</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {comparableProperties.slice(0, 5).map((prop, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-secondary rounded-lg">
                      <div className="flex items-center gap-2">
                        {getPropertyTypeIcon(prop.propertyType)}
                        <div>
                          <div className="font-medium">{prop.squareFeet} sq ft</div>
                          <div className="text-sm text-muted-foreground">
                            {prop.bedrooms}bd {prop.bathrooms}ba
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">{formatCurrency(prop.price)}</div>
                        <div className="text-sm text-muted-foreground">
                          ${Math.round(prop.price / prop.squareFeet)}/sq ft
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
