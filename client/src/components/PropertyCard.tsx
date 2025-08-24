import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Bus, Calendar } from "lucide-react";
import type { BookingWithDetails } from "@/types";

interface PropertyCardProps {
  booking: BookingWithDetails;
  onViewDetails: (bookingId: string) => void;
  onContactAgent: (agentId: string) => void;
}

export default function PropertyCard({ booking, onViewDetails, onContactAgent }: PropertyCardProps) {
  const { property, agent, progress = 0 } = booking;
  
  if (!property) return null;

  const getStatusColor = (status?: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 75) return 'bg-primary-600';
    if (progress >= 50) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  return (
    <Card className="overflow-hidden" data-testid={`property-card-${booking.id}`}>
      <CardContent className="p-0">
        <div className="md:flex">
          <div className="md:flex-shrink-0">
            <img
              className="h-48 w-full object-cover md:w-48"
              src={property.imageUrl || "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"}
              alt="Property exterior view"
            />
          </div>
          <div className="p-6 flex-1">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center mb-2">
                  <Badge 
                    className={getStatusColor(booking.status || 'pending')}
                    data-testid={`status-badge-${booking.id}`}
                  >
                    {booking.status || 'Active'}
                  </Badge>
                  <span className="ml-2 text-sm text-gray-500" data-testid={`property-id-${booking.id}`}>
                    Property ID: #{property.id.slice(0, 8)}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1" data-testid={`property-name-${booking.id}`}>
                  {property.name}
                </h3>
                <p className="text-gray-600 mb-2" data-testid={`property-address-${booking.id}`}>
                  {property.address}
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500">Carpet Area</p>
                    <p className="font-semibold" data-testid={`carpet-area-${booking.id}`}>
                      {property.carpetArea} sq ft
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Built-up Area</p>
                    <p className="font-semibold" data-testid={`buildup-area-${booking.id}`}>
                      {property.builtupArea} sq ft
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Floor</p>
                    <p className="font-semibold" data-testid={`floor-${booking.id}`}>
                      {property.floor}th
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Valuation</p>
                    <p className="font-semibold text-primary-600" data-testid={`valuation-${booking.id}`}>
                      ₹{(Number(property.valuation) / 10000000).toFixed(1)} Cr
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-sm text-gray-500">
                      <Bus size={16} className="mr-1" />
                      <span data-testid={`agent-name-${booking.id}`}>
                        Agent: {agent ? `${agent.firstName} ${agent.lastName}` : 'Not assigned'}
                      </span>
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar size={16} className="mr-1" />
                      <span data-testid={`last-updated-${booking.id}`}>
                        Updated {booking.updatedAt ? new Date(booking.updatedAt).toLocaleDateString() : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="ml-6 flex flex-col space-y-2">
                <Button
                  onClick={() => onViewDetails(booking.id)}
                  data-testid={`view-details-button-${booking.id}`}
                >
                  View Details
                </Button>
                <Button
                  variant="outline"
                  onClick={() => agent && onContactAgent(agent.id)}
                  disabled={!agent}
                  data-testid={`contact-agent-button-${booking.id}`}
                >
                  Contact Agent
                </Button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Registration Progress</span>
                <span className="text-sm text-gray-600" data-testid={`progress-percentage-${booking.id}`}>
                  {progress || 0}%
                </span>
              </div>
              <Progress 
                value={progress} 
                className="w-full h-2"
                data-testid={`progress-bar-${booking.id}`}
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span className={(progress || 0) > 0 ? "text-primary-600" : ""}>Agreement Signed</span>
                <span className={(progress || 0) > 25 ? "text-primary-600" : ""}>Legal Verification</span>
                <span className={(progress || 0) > 50 ? "text-primary-600" : ""}>Registration</span>
                <span className={(progress || 0) > 75 ? "text-primary-600" : ""}>Possession</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
