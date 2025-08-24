import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import PropertyCard from "@/components/PropertyCard";
import StatsCards from "@/components/StatsCards";
import RecentActivities from "@/components/RecentActivities";
import ValuationCalculator from "@/components/ValuationCalculator";
import { Plus, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { BookingWithDetails } from "@/types";

export default function Dashboard() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const { data: bookings, isLoading } = useQuery<BookingWithDetails[]>({
    queryKey: ['/api/bookings'],
  });

  const filteredBookings = bookings?.filter(booking => {
    if (!booking.property) return false;
    
    const matchesSearch = !searchQuery || 
      booking.property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      booking.property.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = !statusFilter || statusFilter === 'all' || booking.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  }) || [];

  const handleViewDetails = (bookingId: string) => {
    toast({
      title: "View Details",
      description: `Viewing details for booking ${bookingId}`,
    });
  };

  const handleContactAgent = (agentId: string) => {
    toast({
      title: "Contact Agent",
      description: `Contacting agent ${agentId}`,
    });
  };

  const handleAddProperty = () => {
    toast({
      title: "Add Property Interest",
      description: "Property interest form would open here",
    });
  };

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-8 bg-gray-200 rounded w-1/3"></div>
        <StatsCards />
        <div className="space-y-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-64 bg-gray-200 rounded-xl"></div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div data-testid="dashboard-page">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Properties</h1>
            <p className="text-gray-600 mt-1">Manage your real estate portfolio and track progress</p>
          </div>
          <Button onClick={handleAddProperty} data-testid="add-property-button">
            <Plus className="mr-2" size={20} />
            Add Property Interest
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Properties Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Your Properties</h2>
          <div className="flex items-center space-x-3">
            {/* Search */}
            <div className="relative">
              <Input
                type="text"
                placeholder="Search properties..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64"
                data-testid="search-properties-input"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            </div>
            
            {/* Filter */}
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-40" data-testid="status-filter">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Property Cards */}
        <div className="space-y-6" data-testid="property-cards-container">
          {filteredBookings.length > 0 ? (
            filteredBookings.map((booking) => (
              <PropertyCard
                key={booking.id}
                booking={booking}
                onViewDetails={handleViewDetails}
                onContactAgent={handleContactAgent}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No properties found</h3>
              <p className="text-gray-500 mb-4">
                {searchQuery || statusFilter
                  ? "Try adjusting your search or filter criteria"
                  : "You haven't added any properties yet"}
              </p>
              <Button onClick={handleAddProperty} data-testid="no-properties-add-button">
                <Plus className="mr-2" size={20} />
                Add Your First Property
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* Valuation Calculator */}
      <ValuationCalculator />

      {/* Recent Activities */}
      <RecentActivities />
    </div>
  );
}
