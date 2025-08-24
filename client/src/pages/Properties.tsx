import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { PropertyWithDetails } from "@/types";

export default function Properties() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: properties, isLoading } = useQuery<PropertyWithDetails[]>({
    queryKey: ['/api/properties', searchQuery],
  });

  const handleAddProperty = () => {
    toast({
      title: "Add Property",
      description: "Property form would open here",
    });
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="h-8 bg-gray-200 rounded w-1/3 animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-40 bg-gray-200 rounded mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div data-testid="properties-page">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
            <p className="text-gray-600 mt-1">Browse all available properties</p>
          </div>
          <Button onClick={handleAddProperty} data-testid="add-property-button">
            <Plus className="mr-2" size={20} />
            Add Property
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Input
            type="text"
            placeholder="Search properties..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="search-properties-input"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="properties-grid">
        {properties && properties.length > 0 ? (
          properties.map((property) => (
            <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video bg-gray-200 relative">
                <img
                  src={property.imageUrl || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"}
                  alt={property.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2">
                  <span className="bg-white px-2 py-1 rounded-full text-xs font-medium">
                    {property.propertyType || 'Residential'}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2" data-testid={`property-name-${property.id}`}>
                  {property.name}
                </h3>
                <p className="text-gray-600 mb-4" data-testid={`property-address-${property.id}`}>
                  {property.address}
                </p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Carpet Area</p>
                    <p className="font-semibold">{property.carpetArea} sq ft</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Floor</p>
                    <p className="font-semibold">{property.floor}th</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500">Valuation</p>
                    <p className="text-lg font-bold text-primary-600">
                      ₹{(Number(property.valuation) / 10000000).toFixed(1)} Cr
                    </p>
                  </div>
                  <Button variant="outline" size="sm" data-testid={`view-property-${property.id}`}>
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="col-span-full text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
            <p className="text-gray-500 mb-4">
              {searchQuery ? "Try adjusting your search criteria" : "No properties available at the moment"}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
