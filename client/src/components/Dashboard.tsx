import StatCard from "./StatCard";
import ComplianceWidget from "./ComplianceWidget";
import DocumentCard from "./DocumentCard";
import CourseCard from "./CourseCard";
import ActivityFeed from "./ActivityFeed";
import { Users, FileText, GraduationCap, Shield, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import courseImage1 from "@assets/generated_images/Security_training_course_image_a3ee87c3.png";
import courseImage2 from "@assets/generated_images/Incident_response_training_image_d87bec96.png";

//todo: remove mock functionality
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
  },
  {
    id: "4",
    type: "incident" as const,
    title: "Incident Report",
    description: "New drone detection in Zone A",
    timestamp: "2 days ago",
    user: "Jan Nowak"
  }
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 md:px-8 py-8">
        <div className="mb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Dashboard</h1>
              <p className="text-muted-foreground">Monitor your C-UAS compliance and training status</p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <Link href="/documents">
                <Button variant="outline" className="gap-2" data-testid="button-documents">
                  <FileText className="h-4 w-4" />
                  Dokumenty
                </Button>
              </Link>
              <Link href="/standards">
                <Button variant="outline" className="gap-2" data-testid="button-standards-library">
                  <BookOpen className="h-4 w-4" />
                  Biblioteka Standardów
                </Button>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Active Subscriptions"
            value={48}
            icon={Users}
            trend={{ value: "12%", positive: true }}
          />
          <StatCard
            title="Documents Generated"
            value={124}
            icon={FileText}
            trend={{ value: "8%", positive: true }}
          />
          <StatCard
            title="Trained Personnel"
            value={387}
            icon={GraduationCap}
            trend={{ value: "24%", positive: true }}
          />
          <StatCard
            title="Compliance Rate"
            value="87%"
            icon={Shield}
            description="Above industry average"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">Recent Documents</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <DocumentCard
                  title="Anti-Drone Policy 2025"
                  type="Security Policy"
                  status="current"
                  lastUpdated="2025-01-15"
                  size="2.4 MB"
                />
                <DocumentCard
                  title="Incident Response Plan"
                  type="Emergency Procedure"
                  status="current"
                  lastUpdated="2025-01-10"
                  size="1.8 MB"
                />
                <DocumentCard
                  title="Training Manual v2"
                  type="Training Document"
                  status="draft"
                  lastUpdated="2025-01-08"
                  size="3.2 MB"
                />
                <DocumentCard
                  title="Compliance Report Q4"
                  type="Audit Report"
                  status="current"
                  lastUpdated="2024-12-28"
                  size="1.1 MB"
                />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-foreground mb-4">Training Courses</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <CourseCard
                  title="C-UAS Fundamentals"
                  description="Learn the basics of anti-drone systems, threat detection, and response procedures."
                  image={courseImage1}
                  duration="2 hours"
                  participants={248}
                  progress={65}
                />
                <CourseCard
                  title="Incident Response"
                  description="Advanced training for incident response teams and security personnel."
                  image={courseImage2}
                  duration="3 hours"
                  participants={156}
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <ComplianceWidget score={87} />
            <ActivityFeed activities={mockActivities} />
          </div>
        </div>
      </div>
    </div>
  );
}
