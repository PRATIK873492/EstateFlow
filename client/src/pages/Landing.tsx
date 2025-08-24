import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building, Users, FileText, Calculator, Shield } from "lucide-react";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-blue-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <Building className="h-16 w-16 text-primary-600" />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6" data-testid="hero-title">
              RealEstate Collab
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto" data-testid="hero-subtitle">
              Professional real estate management platform for lawyers, builders, agents, and clients. 
              Collaborate seamlessly on property deals, legal documentation, and client relationships.
            </p>
            <Button 
              onClick={handleLogin} 
              className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 text-lg"
              data-testid="login-button"
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything you need for real estate collaboration
            </h2>
            <p className="text-lg text-gray-600">
              Powerful tools designed for modern real estate professionals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card data-testid="feature-role-management">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Role-Based Access</h3>
                <p className="text-gray-600">
                  Dedicated dashboards for lawyers, builders, agents, and clients with role-specific features and permissions.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-document-management">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <FileText className="h-6 w-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Document Management</h3>
                <p className="text-gray-600">
                  Track legal documents, sale deeds, agreements, and registration progress with full audit trails.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-property-valuation">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Calculator className="h-6 w-6 text-yellow-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Property Valuation</h3>
                <p className="text-gray-600">
                  Advanced valuation calculator with floor premiums, stamp duty, and registration fee calculations.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-client-tracking">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Building className="h-6 w-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Client & Property Tracking</h3>
                <p className="text-gray-600">
                  Comprehensive client records and property management with agent-client relationship tracking.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-collaboration">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Team Collaboration</h3>
                <p className="text-gray-600">
                  Seamless collaboration between lawyers, builders, and agents with real-time updates and notifications.
                </p>
              </CardContent>
            </Card>

            <Card data-testid="feature-security">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-red-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure & Compliant</h3>
                <p className="text-gray-600">
                  Enterprise-grade security with complete audit logs and compliance features for legal requirements.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to streamline your real estate operations?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of professionals already using RealEstate Collab
          </p>
          <Button 
            onClick={handleLogin}
            className="bg-white text-primary-600 hover:bg-gray-100 px-8 py-3 text-lg"
            data-testid="cta-login-button"
          >
            Start Your Free Trial
          </Button>
        </div>
      </div>
    </div>
  );
}
