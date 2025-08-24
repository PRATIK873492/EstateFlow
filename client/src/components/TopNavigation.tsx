import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Building, Bell, ChevronDown } from "lucide-react";

export default function TopNavigation() {
  const { user } = useAuth();
  const [selectedRole, setSelectedRole] = useState((user && typeof user === 'object' && user !== null && 'role' in user) ? user.role || 'client' : 'client');

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 fixed top-0 w-full z-50" data-testid="top-navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-primary-600 flex items-center">
                <Building className="mr-2" size={20} />
                RealEstate Collab
              </h1>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Role Selector */}
            <div className="hidden md:block">
              <Select value={selectedRole as string} onValueChange={setSelectedRole} data-testid="role-selector">
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="lawyer">Lawyer/Legal Advisor</SelectItem>
                  <SelectItem value="builder">Builder/Architect</SelectItem>
                  <SelectItem value="agent">Agent/Booker</SelectItem>
                  <SelectItem value="client">Client</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative" data-testid="notifications-button">
              <Bell size={20} />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                3
              </span>
            </Button>
            
            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2" data-testid="user-menu-trigger">
                  <img 
                    className="h-8 w-8 rounded-full bg-primary-100" 
                    src={(user && typeof user === 'object' && user !== null && 'profileImageUrl' in user) ? (user.profileImageUrl as string) || `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32` : `https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=32&h=32`}
                    alt="User avatar" 
                  />
                  <span className="hidden md:block font-medium">
                    {(user && typeof user === 'object' && user !== null && 'firstName' in user && 'lastName' in user) ? `${user.firstName || ''} ${user.lastName || ''}`.trim() || 'User' : 'User'}
                  </span>
                  <ChevronDown size={16} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem data-testid="profile-menu-item">Profile</DropdownMenuItem>
                <DropdownMenuItem data-testid="settings-menu-item">Settings</DropdownMenuItem>
                <DropdownMenuItem onClick={handleLogout} data-testid="logout-menu-item">
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
