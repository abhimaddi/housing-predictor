import { EnhancedPricePredictorForm } from "@/components/enhanced-price-predictor-form"
import { MarketTrendsChart } from "@/components/market-trends-chart"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, MapPin, Home, BarChart3 } from "lucide-react"

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary text-balance">
          Advanced Housing Price Predictor
        </h1>
        <p className="text-xl text-muted-foreground text-pretty max-w-3xl mx-auto">
          Get accurate, real-time housing price estimates with future predictions using Zillow API data. 
          Analyze market trends, compare properties, and make informed real estate decisions around Virginia Tech.
        </p>
        
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          <Badge variant="secondary" className="flex items-center gap-1">
            <TrendingUp className="h-3 w-3" />
            Real-time Data
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            Location Analysis
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <Home className="h-3 w-3" />
            Future Predictions
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            <BarChart3 className="h-3 w-3" />
            Market Trends
          </Badge>
        </div>
      </div>

      {/* Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Real-time Pricing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Get current market prices using live Zillow API data for accurate, up-to-date property valuations.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Future Predictions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Advanced ML models predict property values up to 2 years in the future with confidence intervals.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <MapPin className="h-5 w-5 text-primary" />
              Market Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Comprehensive market trends, comparable sales, and neighborhood analysis for informed decisions.
            </p>
          </CardContent>
        </Card>
      </div>

      <EnhancedPricePredictorForm />
    </div>
  )
}
