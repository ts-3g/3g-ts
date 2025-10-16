import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { FileText, GraduationCap, Shield, AlertTriangle } from "lucide-react";

interface Activity {
  id: string;
  type: "document" | "training" | "compliance" | "incident";
  title: string;
  description: string;
  timestamp: string;
  user?: string;
}

interface ActivityFeedProps {
  activities: Activity[];
}

const activityIcons = {
  document: FileText,
  training: GraduationCap,
  compliance: Shield,
  incident: AlertTriangle
};

const activityColors = {
  document: "bg-chart-1/10 text-chart-1",
  training: "bg-chart-2/10 text-chart-2",
  compliance: "bg-primary/10 text-primary",
  incident: "bg-chart-4/10 text-chart-4"
};

export default function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <Card className="p-6" data-testid="card-activity-feed">
      <h3 className="font-semibold text-foreground mb-6">Recent Activity</h3>
      <div className="space-y-6">
        {activities.map((activity) => {
          const Icon = activityIcons[activity.type];
          const colorClass = activityColors[activity.type];
          
          return (
            <div key={activity.id} className="flex gap-4" data-testid={`activity-${activity.id}`}>
              <div className={`h-10 w-10 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}>
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-medium text-foreground text-sm">{activity.title}</p>
                  <span className="text-xs text-muted-foreground shrink-0">{activity.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground">{activity.description}</p>
                {activity.user && (
                  <div className="flex items-center gap-2 mt-2">
                    <Avatar className="h-5 w-5">
                      <AvatarFallback className="text-xs">
                        {activity.user.substring(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-xs text-muted-foreground">{activity.user}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
