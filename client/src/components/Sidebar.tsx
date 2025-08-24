import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Home,
  FileText,
  CreditCard,
  Bus,
  Calculator,
  CalendarPlus,
  Headphones,
} from "lucide-react";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
}

const clientNavItems: NavItem[] = [
  { href: "/", label: "My Properties", icon: Home },
  { href: "/documents", label: "Legal Documents", icon: FileText },
  { href: "/payments", label: "Payments & Fees", icon: CreditCard },
  { href: "/agents", label: "My Agents", icon: Bus },
  { href: "/valuation", label: "Property Valuation", icon: Calculator },
];

export default function Sidebar() {
  const { user } = useAuth();
  const [location] = useLocation();

  if (!user) return null;

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200 fixed h-full overflow-y-auto" data-testid="sidebar">
      <div className="p-4">
        {/* Client Role Navigation */}
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Client Dashboard
          </h3>
          
          {clientNavItems.map((item) => {
            const isActive = location === item.href;
            const Icon = item.icon;
            
            return (
              <Link key={item.href} href={item.href}>
                <button
                  className={cn(
                    "w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive
                      ? "text-primary-600 bg-primary-50"
                      : "text-gray-700 hover:text-primary-600 hover:bg-gray-50"
                  )}
                  data-testid={`nav-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon 
                    size={20} 
                    className={cn(
                      "mr-3",
                      isActive ? "text-primary-500" : "text-gray-400"
                    )} 
                  />
                  {item.label}
                </button>
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 space-y-2">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Quick Actions
          </h3>
          
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-700 hover:text-primary-600 hover:bg-gray-50"
            data-testid="schedule-viewing-button"
          >
            <CalendarPlus size={20} className="mr-3 text-gray-400" />
            Schedule Viewing
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-700 hover:text-primary-600 hover:bg-gray-50"
            data-testid="contact-support-button"
          >
            <Headphones size={20} className="mr-3 text-gray-400" />
            Contact Support
          </Button>
        </div>

        {/* Support Section */}
        <div className="mt-8 p-4 bg-primary-50 rounded-lg">
          <h4 className="text-sm font-semibold text-primary-700 mb-2">Need Help?</h4>
          <p className="text-xs text-primary-600 mb-3">
            Our legal advisors are here to assist you.
          </p>
          <Button 
            className="w-full bg-primary-600 text-white hover:bg-primary-700"
            size="sm"
            data-testid="contact-legal-team-button"
          >
            Contact Legal Team
          </Button>
        </div>
      </div>
    </aside>
  );
}
