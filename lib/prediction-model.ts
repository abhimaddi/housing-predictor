import { housingData } from "./housing-data"

export interface PredictionInputs {
  sqft: number
  bedrooms: number
  bathrooms: number
  distanceToVT: number
  propertyType: string
}

export interface PredictionResult {
  price: number
  explanation: string
  confidence: number
  factors: {
    sqftImpact: number
    locationImpact: number
    typeImpact: number
    bedroomImpact: number
  }
}

// Enhanced prediction model using k-nearest neighbors approach
export function predictHousingPrice(inputs: PredictionInputs): PredictionResult {
  // Find similar properties in the dataset
  const similarities = housingData.map((record) => {
    const sqftDiff = Math.abs(record.sqft - inputs.sqft) / 1000
    const bedroomDiff = Math.abs(record.bedrooms - inputs.bedrooms)
    const bathroomDiff = Math.abs(record.bathrooms - inputs.bathrooms)
    const distanceDiff = Math.abs(record.distance_to_vt - inputs.distanceToVT)
    const typeDiff = record.property_type === inputs.propertyType ? 0 : 1

    // Calculate similarity score (lower is more similar)
    const similarity = sqftDiff + bedroomDiff * 0.5 + bathroomDiff * 0.3 + distanceDiff * 0.4 + typeDiff * 0.6

    return { record, similarity }
  })

  // Get the 5 most similar properties
  const nearestNeighbors = similarities.sort((a, b) => a.similarity - b.similarity).slice(0, 5)

  // Calculate weighted average price
  const totalWeight = nearestNeighbors.reduce((sum, neighbor) => sum + 1 / (neighbor.similarity + 0.1), 0)
  const weightedPrice =
    nearestNeighbors.reduce((sum, neighbor) => {
      const weight = 1 / (neighbor.similarity + 0.1)
      return sum + neighbor.record.price * weight
    }, 0) / totalWeight

  // Calculate impact factors
  const basePrice = 275000 // Average price from dataset
  const sqftImpact = (inputs.sqft - 1500) * 85 // Price per sq ft impact
  const locationImpact = (5 - inputs.distanceToVT) * 12000 // Distance impact
  const bedroomImpact = (inputs.bedrooms - 2.5) * 18000 // Bedroom impact

  // Property type multipliers
  const typeMultipliers = { House: 1.0, Condo: 0.88, Apartment: 0.82 }
  const typeImpact = basePrice * (typeMultipliers[inputs.propertyType as keyof typeof typeMultipliers] - 1)

  // Final prediction with some adjustment based on model
  const finalPrice = Math.round((weightedPrice + basePrice) / 2)

  // Confidence based on similarity of nearest neighbors
  const avgSimilarity = nearestNeighbors.reduce((sum, n) => sum + n.similarity, 0) / nearestNeighbors.length
  const confidence = Math.max(0.6, Math.min(0.95, 1 - avgSimilarity / 3))

  // Generate explanation
  let explanation = "Based on similar properties"
  if (inputs.distanceToVT <= 2) {
    explanation += " with close campus proximity"
  } else if (inputs.distanceToVT >= 6) {
    explanation += " further from campus"
  } else {
    explanation += " at moderate distance from campus"
  }

  if (inputs.sqft > 2000) {
    explanation += " and larger square footage"
  } else if (inputs.sqft < 1200) {
    explanation += " and compact size"
  }

  return {
    price: Math.max(200000, Math.min(500000, finalPrice)),
    explanation,
    confidence: Math.round(confidence * 100) / 100,
    factors: {
      sqftImpact: Math.round(sqftImpact),
      locationImpact: Math.round(locationImpact),
      typeImpact: Math.round(typeImpact),
      bedroomImpact: Math.round(bedroomImpact),
    },
  }
}
