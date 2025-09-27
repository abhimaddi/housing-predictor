// Mock housing dataset for VTHacks13 demo
export interface HousingRecord {
  sqft: number
  bedrooms: number
  bathrooms: number
  distance_to_vt: number
  property_type: string
  price: number
}

// Generate mock dataset with realistic Blacksburg housing values
export const housingData: HousingRecord[] = [
  { sqft: 1200, bedrooms: 2, bathrooms: 1, distance_to_vt: 1.2, property_type: "Apartment", price: 285000 },
  { sqft: 1800, bedrooms: 3, bathrooms: 2, distance_to_vt: 2.1, property_type: "House", price: 325000 },
  { sqft: 950, bedrooms: 1, bathrooms: 1, distance_to_vt: 0.8, property_type: "Condo", price: 245000 },
  { sqft: 2200, bedrooms: 4, bathrooms: 3, distance_to_vt: 3.5, property_type: "House", price: 375000 },
  { sqft: 1400, bedrooms: 2, bathrooms: 2, distance_to_vt: 1.8, property_type: "Condo", price: 295000 },
  { sqft: 1600, bedrooms: 3, bathrooms: 2, distance_to_vt: 4.2, property_type: "House", price: 310000 },
  { sqft: 1100, bedrooms: 2, bathrooms: 1, distance_to_vt: 2.5, property_type: "Apartment", price: 265000 },
  { sqft: 2500, bedrooms: 4, bathrooms: 3, distance_to_vt: 5.1, property_type: "House", price: 395000 },
  { sqft: 1300, bedrooms: 2, bathrooms: 2, distance_to_vt: 1.5, property_type: "Condo", price: 275000 },
  { sqft: 1750, bedrooms: 3, bathrooms: 2, distance_to_vt: 3.8, property_type: "House", price: 335000 },
  { sqft: 900, bedrooms: 1, bathrooms: 1, distance_to_vt: 1.1, property_type: "Apartment", price: 235000 },
  { sqft: 2100, bedrooms: 4, bathrooms: 2, distance_to_vt: 6.2, property_type: "House", price: 365000 },
  { sqft: 1450, bedrooms: 3, bathrooms: 2, distance_to_vt: 2.8, property_type: "Condo", price: 305000 },
  { sqft: 1650, bedrooms: 3, bathrooms: 2, distance_to_vt: 4.5, property_type: "House", price: 315000 },
  { sqft: 1050, bedrooms: 2, bathrooms: 1, distance_to_vt: 3.2, property_type: "Apartment", price: 255000 },
  { sqft: 2800, bedrooms: 5, bathrooms: 4, distance_to_vt: 7.1, property_type: "House", price: 425000 },
  { sqft: 1250, bedrooms: 2, bathrooms: 2, distance_to_vt: 1.9, property_type: "Condo", price: 285000 },
  { sqft: 1900, bedrooms: 3, bathrooms: 3, distance_to_vt: 2.7, property_type: "House", price: 345000 },
  { sqft: 850, bedrooms: 1, bathrooms: 1, distance_to_vt: 2.1, property_type: "Apartment", price: 225000 },
  { sqft: 2300, bedrooms: 4, bathrooms: 3, distance_to_vt: 4.8, property_type: "House", price: 385000 },
  { sqft: 1350, bedrooms: 2, bathrooms: 2, distance_to_vt: 3.1, property_type: "Condo", price: 295000 },
  { sqft: 1550, bedrooms: 3, bathrooms: 2, distance_to_vt: 5.5, property_type: "House", price: 305000 },
  { sqft: 1150, bedrooms: 2, bathrooms: 1, distance_to_vt: 2.3, property_type: "Apartment", price: 275000 },
  { sqft: 2600, bedrooms: 4, bathrooms: 4, distance_to_vt: 6.8, property_type: "House", price: 415000 },
  { sqft: 1400, bedrooms: 3, bathrooms: 2, distance_to_vt: 1.6, property_type: "Condo", price: 315000 },
]

// Calculate dataset statistics
export const getDatasetStats = () => {
  const prices = housingData.map((record) => record.price)
  const distances = housingData.map((record) => record.distance_to_vt)

  return {
    totalRecords: housingData.length,
    avgPrice: Math.round(prices.reduce((sum, price) => sum + price, 0) / prices.length),
    minPrice: Math.min(...prices),
    maxPrice: Math.max(...prices),
    avgDistance: Math.round((distances.reduce((sum, dist) => sum + dist, 0) / distances.length) * 10) / 10,
    propertyTypes: [...new Set(housingData.map((record) => record.property_type))],
  }
}
