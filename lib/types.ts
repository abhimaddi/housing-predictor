// Real estate data types for Zillow API integration

export interface ZillowProperty {
  zpid: string
  address: string
  city: string
  state: string
  zipcode: string
  latitude: number
  longitude: number
  price: number
  bedrooms: number
  bathrooms: number
  squareFeet: number
  lotSize: number
  yearBuilt: number
  propertyType: string
  listingStatus: string
  daysOnMarket: number
  priceHistory: PriceHistoryEntry[]
  zestimate: number
  rentZestimate: number
  lastSoldDate: string
  lastSoldPrice: number
}

export interface PriceHistoryEntry {
  date: string
  price: number
  event: string
}

export interface MarketTrends {
  medianPrice: number
  priceChange: number
  priceChangePercent: number
  inventoryCount: number
  daysOnMarket: number
  pricePerSqFt: number
  marketTemperature: 'hot' | 'warm' | 'cool' | 'cold'
}

export interface FuturePrediction {
  months: number
  predictedPrice: number
  confidence: number
  factors: {
    marketTrend: number
    seasonalAdjustment: number
    economicFactors: number
    locationGrowth: number
  }
}

export interface LocationSearchResult {
  address: string
  latitude: number
  longitude: number
  city: string
  state: string
  zipcode: string
  neighborhood: string
}

export interface PredictionInputs {
  sqft: number
  bedrooms: number
  bathrooms: number
  distanceToVT: number
  propertyType: string
  address?: string
  latitude?: number
  longitude?: number
  yearBuilt?: number
  lotSize?: number
}

export interface EnhancedPredictionResult {
  currentPrice: number
  futurePredictions: FuturePrediction[]
  marketTrends: MarketTrends
  explanation: string
  confidence: number
  factors: {
    sqftImpact: number
    locationImpact: number
    typeImpact: number
    bedroomImpact: number
    marketImpact: number
  }
  comparableProperties: ZillowProperty[]
}
