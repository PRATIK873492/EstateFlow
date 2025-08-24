import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { ValuationResult, ValuationInput } from "@/types";

export default function ValuationCalculator() {
  const { toast } = useToast();
  const [input, setInput] = useState<ValuationInput>({
    carpetArea: 0,
    ratePerSqFt: 0,
    floor: 0,
  });
  const [result, setResult] = useState<ValuationResult | null>(null);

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

  return (
    <Card className="mt-12" data-testid="valuation-calculator">
      <CardHeader>
        <CardTitle>Property Valuation Calculator</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Calculator Form */}
          <div className="space-y-4">
            <div>
              <Label htmlFor="carpetArea">Carpet Area (sq ft)</Label>
              <Input
                id="carpetArea"
                type="number"
                placeholder="Enter carpet area"
                value={input.carpetArea || ''}
                onChange={(e) => setInput(prev => ({ ...prev, carpetArea: Number(e.target.value) }))}
                data-testid="carpet-area-input"
              />
            </div>
            
            <div>
              <Label htmlFor="ratePerSqFt">Rate per sq ft (₹)</Label>
              <Input
                id="ratePerSqFt"
                type="number"
                placeholder="Enter rate per sq ft"
                value={input.ratePerSqFt || ''}
                onChange={(e) => setInput(prev => ({ ...prev, ratePerSqFt: Number(e.target.value) }))}
                data-testid="rate-input"
              />
            </div>
            
            <div>
              <Label htmlFor="floor">Floor Number</Label>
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
            </div>
            
            <Button
              onClick={handleCalculate}
              className="w-full"
              disabled={calculateMutation.isPending}
              data-testid="calculate-button"
            >
              {calculateMutation.isPending ? "Calculating..." : "Calculate Valuation"}
            </Button>
          </div>
          
          {/* Results */}
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Valuation Results</h3>
            
            {result ? (
              <div className="space-y-3">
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
                <hr className="my-3" />
                <div className="flex justify-between text-lg">
                  <span className="font-semibold">Property Value:</span>
                  <span className="font-bold text-primary-600" data-testid="result-total-value">
                    ₹{(result.totalValue / 10000000).toFixed(1)} Cr
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Stamp Duty (5%):</span>
                  <span className="font-semibold" data-testid="result-stamp-duty">
                    ₹{(result.stampDuty / 100000).toFixed(1)} L
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Registration (1%):</span>
                  <span className="font-semibold" data-testid="result-registration">
                    ₹{(result.registration / 100000).toFixed(1)} L
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-gray-500 text-center py-8">
                Enter property details to calculate valuation
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
