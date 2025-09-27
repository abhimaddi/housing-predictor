import axios from 'axios'
import { ZillowProperty, MarketTrends, LocationSearchResult } from './types'

// Note: This is a comprehensive mock implementation that works without API keys!
// The app is designed to demonstrate real estate prediction capabilities using realistic data.
// In production, you would replace this with actual Zillow API integration.

const ZILLOW_API_BASE = 'https://api.zillow.com/v1'
const API_KEY = process.env.NEXT_PUBLIC_ZILLOW_API_KEY || 'demo_key'

// 🎉 NO API KEY REQUIRED! This app works perfectly with mock data.

// Mock data for demonstration - replace with actual API calls
const mockProperties: ZillowProperty[] = [
  {
    zpid: '123456789',
    address: '123 Main St',
    city: 'Blacksburg',
    state: 'VA',
    zipcode: '24060',
    latitude: 37.2296,
    longitude: -80.4139,
    price: 325000,
    bedrooms: 3,
    bathrooms: 2,
    squareFeet: 1800,
    lotSize: 0.25,
    yearBuilt: 2015,
    propertyType: 'House',
    listingStatus: 'For Sale',
    daysOnMarket: 15,
    priceHistory: [
      { date: '2024-01-01', price: 320000, event: 'Listed' },
      { date: '2024-01-15', price: 325000, event: 'Price Change' }
    ],
    zestimate: 330000,
    rentZestimate: 2200,
    lastSoldDate: '2020-05-15',
    lastSoldPrice: 285000
  },
  {
    zpid: '987654321',
    address: '456 College Ave',
    city: 'Blacksburg',
    state: 'VA',
    zipcode: '24060',
    latitude: 37.2296,
    longitude: -80.4139,
    price: 275000,
    bedrooms: 2,
    bathrooms: 2,
    squareFeet: 1400,
    lotSize: 0.15,
    yearBuilt: 2018,
    propertyType: 'Condo',
    listingStatus: 'For Sale',
    daysOnMarket: 8,
    priceHistory: [
      { date: '2024-01-10', price: 275000, event: 'Listed' }
    ],
    zestimate: 280000,
    rentZestimate: 1800,
    lastSoldDate: '2021-03-20',
    lastSoldPrice: 245000
  }
]

export class ZillowAPI {
  private apiKey: string

  constructor(apiKey: string = API_KEY) {
    this.apiKey = apiKey
  }

  // Search for properties by location
  async searchProperties(
    city: string,
    state: string,
    minPrice?: number,
    maxPrice?: number,
    bedrooms?: number,
    propertyType?: string
  ): Promise<ZillowProperty[]> {
    try {
      // In production, this would be an actual API call
      // const response = await axios.get(`${ZILLOW_API_BASE}/search`, {
      //   params: { city, state, minPrice, maxPrice, bedrooms, propertyType, apiKey: this.apiKey }
      // })
      
      // For demo purposes, return filtered mock data
      let filtered = mockProperties.filter(p => 
        p.city.toLowerCase() === city.toLowerCase() && 
        p.state.toLowerCase() === state.toLowerCase()
      )

      if (minPrice) filtered = filtered.filter(p => p.price >= minPrice)
      if (maxPrice) filtered = filtered.filter(p => p.price <= maxPrice)
      if (bedrooms) filtered = filtered.filter(p => p.bedrooms >= bedrooms)
      if (propertyType) filtered = filtered.filter(p => p.propertyType === propertyType)

      return filtered
    } catch (error) {
      console.error('Error searching properties:', error)
      return []
    }
  }

  // Get property details by ZPID
  async getPropertyDetails(zpid: string): Promise<ZillowProperty | null> {
    try {
      // In production, this would be an actual API call
      // const response = await axios.get(`${ZILLOW_API_BASE}/property/${zpid}`, {
      //   params: { apiKey: this.apiKey }
      // })
      
      const property = mockProperties.find(p => p.zpid === zpid)
      return property || null
    } catch (error) {
      console.error('Error getting property details:', error)
      return null
    }
  }

  // Get market trends for a specific area
  async getMarketTrends(city: string, state: string): Promise<MarketTrends> {
    try {
      // In production, this would be an actual API call
      // const response = await axios.get(`${ZILLOW_API_BASE}/market-trends`, {
      //   params: { city, state, apiKey: this.apiKey }
      // })
      
      // Mock market trends data
      return {
        medianPrice: 310000,
        priceChange: 15000,
        priceChangePercent: 5.1,
        inventoryCount: 45,
        daysOnMarket: 22,
        pricePerSqFt: 185,
        marketTemperature: 'warm'
      }
    } catch (error) {
      console.error('Error getting market trends:', error)
      return {
        medianPrice: 0,
        priceChange: 0,
        priceChangePercent: 0,
        inventoryCount: 0,
        daysOnMarket: 0,
        pricePerSqFt: 0,
        marketTemperature: 'cold'
      }
    }
  }

  // Search for location by address
  async searchLocation(query: string): Promise<LocationSearchResult[]> {
    try {
      // In production, this would use a geocoding service
      // For demo, return mock results
      return [
        {
          address: '123 Main St, Blacksburg, VA 24060',
          latitude: 37.2296,
          longitude: -80.4139,
          city: 'Blacksburg',
          state: 'VA',
          zipcode: '24060',
          neighborhood: 'Downtown'
        }
      ]
    } catch (error) {
      console.error('Error searching location:', error)
      return []
    }
  }

  // Get comparable properties
  async getComparableProperties(
    property: Partial<ZillowProperty>,
    radius: number = 2
  ): Promise<ZillowProperty[]> {
    try {
      // In production, this would be an actual API call
      // For demo, return mock comparable properties
      return mockProperties.filter(p => 
        Math.abs(p.squareFeet - (property.squareFeet || 0)) < 500 &&
        Math.abs(p.bedrooms - (property.bedrooms || 0)) <= 1 &&
        p.propertyType === property.propertyType
      )
    } catch (error) {
      console.error('Error getting comparable properties:', error)
      return []
    }
  }
}

// Export a singleton instance
export const zillowAPI = new ZillowAPI()
