import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Download, Eye, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data structure - in real app this would come from API
const mockDocuments = [
  {
    id: '1',
    documentName: 'Sale Agreement - Skyline Residency',
    documentType: 'agreement',
    status: 'completed',
    propertyName: 'Skyline Residency, Unit 15B',
    lastUpdated: '2024-01-15',
  },
  {
    id: '2',
    documentName: 'Legal Verification Report',
    documentType: 'verification',
    status: 'pending',
    propertyName: 'Skyline Residency, Unit 15B',
    lastUpdated: '2024-01-12',
  },
  {
    id: '3',
    documentName: 'Registration Documents',
    documentType: 'registration',
    status: 'pending',
    propertyName: 'Commercial Plaza, Office 204',
    lastUpdated: '2024-01-10',
  },
];

export default function Documents() {
  const { toast } = useToast();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 hover:bg-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200';
      case 'verified':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 hover:bg-gray-200';
    }
  };

  const handleViewDocument = (docId: string) => {
    toast({
      title: "View Document",
      description: `Opening document ${docId}`,
    });
  };

  const handleDownloadDocument = (docId: string) => {
    toast({
      title: "Download Started",
      description: `Downloading document ${docId}`,
    });
  };

  const handleAddDocument = () => {
    toast({
      title: "Add Document",
      description: "Document upload form would open here",
    });
  };

  return (
    <div data-testid="documents-page">
      {/* Page Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Legal Documents</h1>
            <p className="text-gray-600 mt-1">Track and manage all property-related documents</p>
          </div>
          <Button onClick={handleAddDocument} data-testid="add-document-button">
            <Plus className="mr-2" size={20} />
            Upload Document
          </Button>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 gap-6" data-testid="documents-list">
        {mockDocuments.map((document) => (
          <Card key={document.id} data-testid={`document-card-${document.id}`}>
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="h-6 w-6 text-blue-600" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900" data-testid={`document-name-${document.id}`}>
                        {document.documentName}
                      </h3>
                      <Badge 
                        className={getStatusColor(document.status)}
                        data-testid={`document-status-${document.id}`}
                      >
                        {document.status}
                      </Badge>
                    </div>
                    <p className="text-gray-600 mb-2" data-testid={`document-property-${document.id}`}>
                      Property: {document.propertyName}
                    </p>
                    <div className="flex items-center text-sm text-gray-500">
                      <span>Document Type: {document.documentType}</span>
                      <span className="mx-2">•</span>
                      <span>Last updated: {new Date(document.lastUpdated).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleViewDocument(document.id)}
                    data-testid={`view-document-${document.id}`}
                  >
                    <Eye size={16} className="mr-2" />
                    View
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadDocument(document.id)}
                    data-testid={`download-document-${document.id}`}
                  >
                    <Download size={16} className="mr-2" />
                    Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Document Categories */}
      <div className="mt-12">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Document Categories</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { type: 'Sale Deed', count: 2, icon: FileText, color: 'bg-blue-100 text-blue-600' },
            { type: 'Leave & License', count: 1, icon: FileText, color: 'bg-green-100 text-green-600' },
            { type: 'Will', count: 0, icon: FileText, color: 'bg-purple-100 text-purple-600' },
            { type: 'Special Cases', count: 1, icon: FileText, color: 'bg-red-100 text-red-600' },
          ].map((category) => (
            <Card key={category.type} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className={`w-12 h-12 ${category.color.split(' ')[0]} rounded-lg flex items-center justify-center mx-auto mb-4`}>
                  <category.icon className={`h-6 w-6 ${category.color.split(' ')[1]}`} />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{category.type}</h3>
                <p className="text-2xl font-bold text-primary-600">{category.count}</p>
                <p className="text-sm text-gray-500">documents</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
