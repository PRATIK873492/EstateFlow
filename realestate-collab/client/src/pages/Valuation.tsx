import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calculator, TrendingUp, DollarSign, Building2, Info } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { ValuationResult, ValuationInput } from "@/types";

export default function Valuation() {
  const { toast } = useToast();
  const [input, setInput] = useState<ValuationInput>({
    carpetArea: 0,
    ratePerSqFt: 0,
    floor: 0,
  });
  const [result, setResult] = useState<ValuationResult | null>(null);
  const [propertyType, setPropertyType] = useState("residential");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const calculateMutation = useMutation({
    mutationFn: async (data: ValuationInput) => {
      const response = await apiRequest('POST', '/api/calculate-valuation', data);
      return response.json();
    },
    onSuccess: (data: ValuationResult) => {
      setResult(data);
      toast({
        title: "Valuation calculated",
        description: "Property valuation has been calculated successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Calculation failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleCalculate = () => {
    if (!input.carpetArea || !input.ratePerSqFt || !input.floor) {
      toast({
        title: "Missing fields",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }
    calculateMutation.mutate(input);
  };

  const handleReset = () => {
    setInput({ carpetArea: 0, ratePerSqFt: 0, floor: 0 });
    setResult(null);
    setPropertyType("residential");
    setLocation("");
    setNotes("");
  };

  const getFloorPremiumText = (floor: number) => {
    if (floor >= 1 && floor <= 4) return "No premium";
    if (floor >= 5 && floor <= 10) return "+5% premium";
    if (floor >= 11 && floor <= 15) return "+8% premium";
    if (floor >= 16) return "+12% premium";
    return "Select floor";
  };

  const formatCurrency = (amount: number) => {
    if (amount >= 10000000) {
      return `₹${(amount / 10000000).toFixed(2)} Cr`;
    } else if (amount >= 100000) {
      return `₹${(amount / 100000).toFixed(2)} L`;
    } else {
      return `₹${amount.toLocaleString()}`;
    }
  };

  return (
    <div data-testid="valuation-page">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Property Valuation Calculator</h1>
        <p className="text-gray-600 mt-1">Calculate accurate property valuations with floor premiums and charges</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Calculator className="h-5 w-5 text-primary-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Advanced</h3>
            <p className="text-sm text-gray-600">Floor Premium Calculator</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Accurate</h3>
            <p className="text-sm text-gray-600">Market Rate Based</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <DollarSign className="h-5 w-5 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Complete</h3>
            <p className="text-sm text-gray-600">Includes All Charges</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Building2 className="h-5 w-5 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900">Versatile</h3>
            <p className="text-sm text-gray-600">All Property Types</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Calculator Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calculator className="mr-2" size={20} />
              Property Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Property Type */}
            <div>
              <Label htmlFor="propertyType">Property Type</Label>
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger data-testid="property-type-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                placeholder="Enter property location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                data-testid="location-input"
              />
            </div>
            
            {/* Carpet Area */}
            <div>
              <Label htmlFor="carpetArea">Carpet Area (sq ft) *</Label>
              <Input
                id="carpetArea"
                type="number"
                placeholder="Enter carpet area"
                value={input.carpetArea || ''}
                onChange={(e) => setInput(prev => ({ ...prev, carpetArea: Number(e.target.value) }))}
                data-testid="carpet-area-input"
              />
              <p className="text-xs text-gray-500 mt-1">Built-up area will be calculated as carpet area × 1.2</p>
            </div>
            
            {/* Rate per sq ft */}
            <div>
              <Label htmlFor="ratePerSqFt">Rate per sq ft (₹) *</Label>
              <Input
                id="ratePerSqFt"
                type="number"
                placeholder="Enter rate per sq ft"
                value={input.ratePerSqFt || ''}
                onChange={(e) => setInput(prev => ({ ...prev, ratePerSqFt: Number(e.target.value) }))}
                data-testid="rate-input"
              />
            </div>
            
            {/* Floor Number */}
            <div>
              <Label htmlFor="floor">Floor Number *</Label>
              <Select
                value={input.floor.toString()}
                onValueChange={(value) => setInput(prev => ({ ...prev, floor: Number(value) }))}
              >
                <SelectTrigger data-testid="floor-select">
                  <SelectValue placeholder="Select floor" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1st - 4th Floor (No premium)</SelectItem>
                  <SelectItem value="5">5th - 10th Floor (+5% premium)</SelectItem>
                  <SelectItem value="11">11th - 15th Floor (+8% premium)</SelectItem>
                  <SelectItem value="16">16th Floor & above (+12% premium)</SelectItem>
                </SelectContent>
              </Select>
              {input.floor > 0 && (
                <Badge className="mt-2 bg-blue-100 text-blue-800">
                  {getFloorPremiumText(input.floor)}
                </Badge>
              )}
            </div>

            {/* Notes */}
            <div>
              <Label htmlFor="notes">Additional Notes (Optional)</Label>
              <Textarea
                id="notes"
                placeholder="Any additional information about the property..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                data-testid="notes-textarea"
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button
                onClick={handleCalculate}
                className="flex-1"
                disabled={calculateMutation.isPending}
                data-testid="calculate-button"
              >
                {calculateMutation.isPending ? "Calculating..." : "Calculate Valuation"}
              </Button>
              <Button
                variant="outline"
                onClick={handleReset}
                data-testid="reset-button"
              >
                Reset
              </Button>
            </div>
          </CardContent>
        </Card>
        
        {/* Results */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="mr-2" size={20} />
              Valuation Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            {result ? (
              <div className="space-y-6">
                {/* Property Summary */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Property Summary</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Type:</span>
                      <span className="ml-2 font-medium capitalize">{propertyType}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Location:</span>
                      <span className="ml-2 font-medium">{location || 'Not specified'}</span>
                    </div>
                  </div>
                </div>

                {/* Area Calculations */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Area Calculations</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Carpet Area:</span>
                      <span className="font-semibold" data-testid="result-carpet-area">
                        {result.carpetArea.toLocaleString()} sq ft
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Built-up Area:</span>
                      <span className="font-semibold" data-testid="result-buildup-area">
                        {result.builtupArea.toLocaleString()} sq ft
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Base Rate:</span>
                      <span className="font-semibold" data-testid="result-base-rate">
                        ₹{result.baseRate.toLocaleString()}/sq ft
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Floor Premium:</span>
                      <span className="font-semibold text-green-600" data-testid="result-floor-premium">
                        {result.floorPremium}
                      </span>
                    </div>
                  </div>
                </div>

                <hr />

                {/* Value Breakdown */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900">Value Breakdown</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-lg">
                      <span className="font-semibold">Property Value:</span>
                      <span className="font-bold text-primary-600" data-testid="result-total-value">
                        {formatCurrency(result.totalValue)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Stamp Duty (5%):</span>
                      <span className="font-semibold" data-testid="result-stamp-duty">
                        {formatCurrency(result.stampDuty)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Registration (1%):</span>
                      <span className="font-semibold" data-testid="result-registration">
                        {formatCurrency(result.registration)}
                      </span>
                    </div>
                  </div>
                </div>

                <hr />

                {/* Total Investment */}
                <div className="bg-primary-50 rounded-lg p-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-primary-700">Total Investment:</span>
                    <span className="text-2xl font-bold text-primary-600" data-testid="result-grand-total">
                      {formatCurrency(result.grandTotal)}
                    </span>
                  </div>
                  <p className="text-sm text-primary-600 mt-2">
                    Includes property value, stamp duty, and registration charges
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3">
                  <Button variant="outline" className="flex-1" data-testid="save-valuation-button">
                    Save Valuation
                  </Button>
                  <Button variant="outline" className="flex-1" data-testid="share-valuation-button">
                    Share Report
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calculator className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">Ready to Calculate</h3>
                <p className="text-gray-500">
                  Enter property details on the left to get an accurate valuation
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Information Section */}
      <Card className="mt-8">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Info className="mr-2" size={20} />
            Valuation Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Floor Premium Structure</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>1st - 4th Floor:</span>
                  <span className="font-medium">No premium</span>
                </div>
                <div className="flex justify-between">
                  <span>5th - 10th Floor:</span>
                  <span className="font-medium text-green-600">+5% premium</span>
                </div>
                <div className="flex justify-between">
                  <span>11th - 15th Floor:</span>
                  <span className="font-medium text-blue-600">+8% premium</span>
                </div>
                <div className="flex justify-between">
                  <span>16th Floor & above:</span>
                  <span className="font-medium text-purple-600">+12% premium</span>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Additional Charges</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Stamp Duty:</span>
                  <span className="font-medium">5% of property value</span>
                </div>
                <div className="flex justify-between">
                  <span>Registration Fee:</span>
                  <span className="font-medium">1% of property value</span>
                </div>
                <div className="flex justify-between">
                  <span>Built-up Area Formula:</span>
                  <span className="font-medium">Carpet Area × 1.2</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Note:</strong> This calculator provides estimates based on standard formulas. 
              Actual property values may vary based on market conditions, property condition, 
              and local regulations. Consult with a certified property valuer for official assessments.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
