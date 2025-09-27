import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { housingData, getDatasetStats } from "@/lib/housing-data"

export default function DataPage() {
  const stats = getDatasetStats()

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-primary text-balance">About the Data</h1>
        <p className="text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
          Explore the mock dataset used for price predictions and understand the data behind our model.
        </p>
      </div>

      {/* Dataset Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Properties</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.totalRecords}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Average Price</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">${stats.avgPrice.toLocaleString()}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Price Range</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">
              ${stats.minPrice.toLocaleString()} - ${stats.maxPrice.toLocaleString()}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg Distance to VT</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{stats.avgDistance} miles</div>
          </CardContent>
        </Card>
      </div>

      {/* Property Types Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Property Types</CardTitle>
          <CardDescription>Distribution of property types in the dataset</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {stats.propertyTypes.map((type) => {
              const count = housingData.filter((record) => record.property_type === type).length
              const percentage = Math.round((count / stats.totalRecords) * 100)
              return (
                <Badge key={type} variant="secondary" className="text-sm px-3 py-1">
                  {type}: {count} ({percentage}%)
                </Badge>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Dataset Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Dataset Preview</CardTitle>
          <CardDescription>First 10 records from our mock housing dataset</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Square Feet</TableHead>
                  <TableHead>Bedrooms</TableHead>
                  <TableHead>Bathrooms</TableHead>
                  <TableHead>Distance to VT</TableHead>
                  <TableHead>Property Type</TableHead>
                  <TableHead className="text-right">Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {housingData.slice(0, 10).map((record, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{record.sqft.toLocaleString()}</TableCell>
                    <TableCell>{record.bedrooms}</TableCell>
                    <TableCell>{record.bathrooms}</TableCell>
                    <TableCell>{record.distance_to_vt} mi</TableCell>
                    <TableCell>
                      <Badge variant="outline">{record.property_type}</Badge>
                    </TableCell>
                    <TableCell className="text-right font-medium">${record.price.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          <div className="mt-4 text-center text-sm text-muted-foreground">
            Showing 10 of {stats.totalRecords} total records
          </div>
        </CardContent>
      </Card>

      {/* Data Methodology */}
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">Data Methodology</CardTitle>
          <CardDescription>How our prediction model works</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold text-foreground mb-2">K-Nearest Neighbors Algorithm</h4>
            <p className="text-muted-foreground">
              Our model uses a k-nearest neighbors approach to find the 5 most similar properties in the dataset based
              on square footage, bedrooms, bathrooms, distance to VT, and property type.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Similarity Scoring</h4>
            <p className="text-muted-foreground">
              Properties are scored based on how closely they match your inputs, with weighted importance given to
              different factors like location proximity and property characteristics.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-2">Price Calculation</h4>
            <p className="text-muted-foreground">
              The final prediction is a weighted average of similar properties, adjusted for market factors and location
              premiums near Virginia Tech campus.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimer */}
      <Card className="border-accent/20 bg-accent/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <div className="text-2xl">⚠️</div>
            <div>
              <h4 className="font-semibold text-foreground mb-2">Important Disclaimer</h4>
              <p className="text-muted-foreground">
                This dataset contains synthetic data created specifically for the VTHacks13 hackathon demonstration. The
                prices and property details are not based on real market data and should not be used for actual real
                estate decisions or investment purposes.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
