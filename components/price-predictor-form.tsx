"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { predictHousingPrice, type PredictionInputs, type PredictionResult } from "@/lib/prediction-model"

export function PricePredictorForm() {
  const [inputs, setInputs] = useState<PredictionInputs>({
    sqft: 1500,
    bedrooms: 3,
    bathrooms: 2,
    distanceToVT: 3,
    propertyType: "House",
  })

  const [prediction, setPrediction] = useState<PredictionResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handlePredict = async () => {
    setIsLoading(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    const result = predictHousingPrice(inputs)
    setPrediction(result)

    setIsLoading(false)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Input Form */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-primary">Property Details</CardTitle>
          <CardDescription>Adjust these fields to get your price estimate</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <Label className="text-sm font-semibold text-foreground">
              Square Footage: {inputs.sqft.toLocaleString()} sq ft
            </Label>
            <Slider
              value={[inputs.sqft]}
              onValueChange={(value) => setInputs((prev) => ({ ...prev, sqft: value[0] }))}
              min={500}
              max={3000}
              step={50}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold text-foreground">Bedrooms: {inputs.bedrooms}</Label>
            <Slider
              value={[inputs.bedrooms]}
              onValueChange={(value) => setInputs((prev) => ({ ...prev, bedrooms: value[0] }))}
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
              onValueChange={(value) => setInputs((prev) => ({ ...prev, bathrooms: value[0] }))}
              min={1}
              max={4}
              step={1}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold text-foreground">Distance to VT: {inputs.distanceToVT} miles</Label>
            <Slider
              value={[inputs.distanceToVT]}
              onValueChange={(value) => setInputs((prev) => ({ ...prev, distanceToVT: value[0] }))}
              min={0}
              max={15}
              step={0.5}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <Label className="text-sm font-semibold text-foreground">Property Type</Label>
            <Select
              value={inputs.propertyType}
              onValueChange={(value) => setInputs((prev) => ({ ...prev, propertyType: value }))}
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

          <Button
            onClick={handlePredict}
            disabled={isLoading}
            className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold"
          >
            {isLoading ? "Calculating..." : "💰 Predict Price"}
          </Button>
        </CardContent>
      </Card>

      {/* Prediction Result */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="text-primary">Price Estimate</CardTitle>
          <CardDescription>Estimated price based on your inputs</CardDescription>
        </CardHeader>
        <CardContent>
          {prediction ? (
            <div className="space-y-6">
              <div className="text-center space-y-2">
                <div className="text-4xl font-bold text-primary">${prediction.price.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground">
                  Confidence: {(prediction.confidence * 100).toFixed(0)}%
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-center text-muted-foreground">{prediction.explanation}</p>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="bg-secondary p-3 rounded-lg">
                    <div className="font-medium text-secondary-foreground">Size Impact</div>
                    <div className="text-muted-foreground">
                      {prediction.factors.sqftImpact >= 0 ? "+" : ""}${prediction.factors.sqftImpact.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-secondary p-3 rounded-lg">
                    <div className="font-medium text-secondary-foreground">Location Impact</div>
                    <div className="text-muted-foreground">
                      {prediction.factors.locationImpact >= 0 ? "+" : ""}$
                      {prediction.factors.locationImpact.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-secondary p-3 rounded-lg">
                    <div className="font-medium text-secondary-foreground">Bedroom Impact</div>
                    <div className="text-muted-foreground">
                      {prediction.factors.bedroomImpact >= 0 ? "+" : ""}$
                      {prediction.factors.bedroomImpact.toLocaleString()}
                    </div>
                  </div>
                  <div className="bg-secondary p-3 rounded-lg">
                    <div className="font-medium text-secondary-foreground">Type Impact</div>
                    <div className="text-muted-foreground">
                      {prediction.factors.typeImpact >= 0 ? "+" : ""}${prediction.factors.typeImpact.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-secondary rounded-lg">
                <p className="text-sm text-secondary-foreground">
                  <strong>Note:</strong> This is a demo using synthetic data for VTHacks13. Not intended for actual real
                  estate decisions.
                </p>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <div className="text-6xl mb-4">🏠</div>
              <p>Enter property details and click "Predict Price" to see your estimate</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
