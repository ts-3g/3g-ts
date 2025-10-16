import { Card } from "@/components/ui/card";
import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    positive: boolean;
  };
  description?: string;
}

export default function StatCard({ title, value, icon: Icon, trend, description }: StatCardProps) {
  return (
    <Card className="p-6" data-testid={`card-stat-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
      {trend && (
        <div className="flex items-center gap-1">
          <span className={`text-sm font-medium ${trend.positive ? 'text-chart-2' : 'text-chart-4'}`}>
            {trend.positive ? '↑' : '↓'} {trend.value}
          </span>
          <span className="text-sm text-muted-foreground">vs last month</span>
        </div>
      )}
      {description && (
        <p className="text-sm text-muted-foreground mt-2">{description}</p>
      )}
    </Card>
  );
}
