import StatCard from '../StatCard';
import { Users } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="p-8 bg-background">
      <StatCard
        title="Active Subscriptions"
        value={48}
        icon={Users}
        trend={{ value: "12%", positive: true }}
      />
    </div>
  );
}
