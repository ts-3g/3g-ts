import ActivityFeed from '../ActivityFeed';

const mockActivities = [
  {
    id: "1",
    type: "document" as const,
    title: "Policy Updated",
    description: "Anti-Drone Policy 2025 has been updated",
    timestamp: "2 hours ago",
    user: "Anna Kowalska"
  },
  {
    id: "2",
    type: "training" as const,
    title: "Training Completed",
    description: "5 employees completed C-UAS Fundamentals course",
    timestamp: "5 hours ago"
  },
  {
    id: "3",
    type: "compliance" as const,
    title: "Compliance Check",
    description: "Monthly compliance score: 87%",
    timestamp: "1 day ago"
  }
];

export default function ActivityFeedExample() {
  return (
    <div className="p-8 bg-background max-w-2xl">
      <ActivityFeed activities={mockActivities} />
    </div>
  );
}
