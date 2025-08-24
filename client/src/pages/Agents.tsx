import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bus, Search, Phone, Mail, MapPin, Star, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { User, BookingWithDetails } from "@/types";

// Mock data structure - in real app this would come from API
const mockAgents = [
  {
    id: '1',
    firstName: 'Priya',
    lastName: 'Sharma',
    email: 'priya.sharma@example.com',
    phone: '+91 98765 43210',
    specialization: 'Residential Properties',
    experience: '8 years',
    rating: 4.8,
    activeClients: 12,
    dealsCompleted: 45,
    location: 'Mumbai, Maharashtra',
    profileImageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b27c?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150',
  },
  {
    id: '2',
    firstName: 'Rajesh',
    lastName: 'Kumar',
    email: 'rajesh.kumar@example.com',
    phone: '+91 87654 32109',
    specialization: 'Commercial Properties',
    experience: '12 years',
    rating: 4.9,
    activeClients: 8,
    dealsCompleted: 67,
    location: 'Mumbai, Maharashtra',
    profileImageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150',
  },
  {
    id: '3',
    firstName: 'Anita',
    lastName: 'Patel',
    email: 'anita.patel@example.com',
    phone: '+91 76543 21098',
    specialization: 'Luxury Properties',
    experience: '6 years',
    rating: 4.7,
    activeClients: 15,
    dealsCompleted: 32,
    location: 'Mumbai, Maharashtra',
    profileImageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150',
  },
];

export default function Agents() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");

  const { data: bookings } = useQuery<BookingWithDetails[]>({
    queryKey: ['/api/bookings'],
  });

  const handleContactAgent = (agentId: string, contactMethod: 'phone' | 'email') => {
    const agent = mockAgents.find(a => a.id === agentId);
    if (agent) {
      toast({
        title: "Contact Agent",
        description: `Contacting ${agent.firstName} ${agent.lastName} via ${contactMethod}`,
      });
    }
  };

  const handleViewProfile = (agentId: string) => {
    toast({
      title: "Agent Profile",
      description: `Opening profile for agent ${agentId}`,
    });
  };

  const handleAddAgent = () => {
    toast({
      title: "Add Agent",
      description: "Agent invitation form would open here",
    });
  };

  const filteredAgents = mockAgents.filter(agent =>
    !searchQuery ||
    `${agent.firstName} ${agent.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
    agent.specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={i < Math.floor(rating) ? "text-yellow-400 fill-current" : "text-gray-300"}
      />
    ));
  };

  return (
    <div data-testid="agents-page">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">My Agents</h1>
            <p className="text-gray-600 mt-1">Manage your real estate agent relationships</p>
          </div>
          <Button onClick={handleAddAgent} data-testid="add-agent-button">
            <Plus className="mr-2" size={20} />
            Add Agent
          </Button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Input
            type="text"
            placeholder="Search agents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="search-agents-input"
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      {/* My Active Agents */}
      <div className="mb-12">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Active Agent Relationships</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" data-testid="active-agents-grid">
          {bookings?.slice(0, 2).map((booking) => {
            if (!booking.agent) return null;
            const agent = booking.agent;
            
            return (
              <Card key={booking.id} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage 
                        src={agent.profileImageUrl || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150"} 
                        alt={`${agent.firstName} ${agent.lastName}`} 
                      />
                      <AvatarFallback>{agent.firstName?.[0]}{agent.lastName?.[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900" data-testid={`agent-name-${booking.id}`}>
                        {agent.firstName} {agent.lastName}
                      </h3>
                      <p className="text-gray-600 mb-2">Primary Agent</p>
                      <div className="space-y-1 text-sm text-gray-500">
                        <div className="flex items-center">
                          <Mail size={14} className="mr-2" />
                          <span>{agent.email}</span>
                        </div>
                        <div className="flex items-center">
                          <MapPin size={14} className="mr-2" />
                          <span>Property: {booking.property?.name}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col space-y-2">
                      <Button
                        size="sm"
                        onClick={() => handleContactAgent(agent.id, 'phone')}
                        data-testid={`contact-agent-phone-${booking.id}`}
                      >
                        <Phone size={16} className="mr-2" />
                        Call
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleContactAgent(agent.id, 'email')}
                        data-testid={`contact-agent-email-${booking.id}`}
                      >
                        <Mail size={16} className="mr-2" />
                        Email
                      </Button>
                    </div>
                  </div>
                  
                  {/* Property Details */}
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-medium text-gray-900 mb-2">Working on Property:</h4>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">{booking.property?.name}</p>
                        <Badge className="mt-1 bg-primary-100 text-primary-800">
                          {booking.status}
                        </Badge>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewProfile(agent.id)}
                        data-testid={`view-agent-profile-${booking.id}`}
                      >
                        View Profile
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Available Agents */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Available Agents</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="available-agents-grid">
          {filteredAgents.map((agent) => (
            <Card key={agent.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <Avatar className="h-20 w-20 mx-auto mb-3">
                    <AvatarImage src={agent.profileImageUrl} alt={`${agent.firstName} ${agent.lastName}`} />
                    <AvatarFallback className="text-lg">{agent.firstName[0]}{agent.lastName[0]}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-lg font-semibold text-gray-900" data-testid={`available-agent-name-${agent.id}`}>
                    {agent.firstName} {agent.lastName}
                  </h3>
                  <p className="text-gray-600">{agent.specialization}</p>
                  <div className="flex items-center justify-center mt-2">
                    {renderStars(agent.rating)}
                    <span className="ml-2 text-sm text-gray-600">({agent.rating})</span>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-sm text-gray-500">
                    <Bus size={14} className="mr-2" />
                    <span>{agent.experience} experience</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin size={14} className="mr-2" />
                    <span>{agent.location}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-primary-600">{agent.activeClients}</p>
                    <p className="text-xs text-gray-500">Active Clients</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{agent.dealsCompleted}</p>
                    <p className="text-xs text-gray-500">Deals Closed</p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => handleViewProfile(agent.id)}
                    data-testid={`view-profile-${agent.id}`}
                  >
                    View Profile
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => handleContactAgent(agent.id, 'phone')}
                    data-testid={`contact-available-agent-${agent.id}`}
                  >
                    Contact
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Agent Performance Summary */}
      <Card className="mt-12">
        <CardHeader>
          <CardTitle>Agent Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Bus className="h-6 w-6 text-primary-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">2</p>
              <p className="text-sm text-gray-500">Active Agents</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Star className="h-6 w-6 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">4.8</p>
              <p className="text-sm text-gray-500">Avg Rating</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Phone className="h-6 w-6 text-yellow-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">24</p>
              <p className="text-sm text-gray-500">Interactions</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">3</p>
              <p className="text-sm text-gray-500">Properties</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
