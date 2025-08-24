import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, AlertTriangle, UserPlus, Clock } from "lucide-react";
import type { Activity } from "@/types";

const getActivityIcon = (activityType: string) => {
  switch (activityType) {
    case 'document_created':
    case 'document_updated':
      return FileText;
    case 'payment_reminder':
      return AlertTriangle;
    case 'agent_assigned':
      return UserPlus;
    default:
      return Clock;
  }
};

const getActivityColor = (activityType: string) => {
  switch (activityType) {
    case 'document_created':
    case 'document_updated':
      return 'bg-primary-100 text-primary-600';
    case 'payment_reminder':
      return 'bg-yellow-100 text-yellow-600';
    case 'agent_assigned':
      return 'bg-green-100 text-green-600';
    default:
      return 'bg-gray-100 text-gray-600';
  }
};

export default function RecentActivities() {
  const { data: activities, isLoading } = useQuery<Activity[]>({
    queryKey: ['/api/activities'],
  });

  if (isLoading) {
    return (
      <Card className="mt-12">
        <CardHeader>
          <CardTitle>Recent Activities</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg animate-pulse">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/4"></div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mt-12" data-testid="recent-activities">
      <CardHeader>
        <CardTitle>Recent Activities</CardTitle>
      </CardHeader>
      <CardContent>
        {activities && activities.length > 0 ? (
          <div className="space-y-4">
            {activities.map((activity) => {
              const Icon = getActivityIcon(activity.activityType);
              const iconColor = getActivityColor(activity.activityType);
              
              return (
                <div
                  key={activity.id}
                  className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg"
                  data-testid={`activity-${activity.id}`}
                >
                  <div className="flex-shrink-0">
                    <div className={`w-10 h-10 ${iconColor} rounded-full flex items-center justify-center`}>
                      <Icon size={20} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900" data-testid={`activity-title-${activity.id}`}>
                      {activity.title}
                    </p>
                    <p className="text-sm text-gray-600" data-testid={`activity-description-${activity.id}`}>
                      {activity.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-1" data-testid={`activity-timestamp-${activity.id}`}>
                      {activity.createdAt ? new Date(activity.createdAt).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      }) : 'Unknown date'}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-gray-500">
            <Clock size={48} className="mx-auto mb-4 text-gray-300" />
            <p>No recent activities</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
