import { FileText, GraduationCap, ShieldCheck } from "lucide-react";
import { Card } from "@/components/ui/card";

const features = [
  {
    icon: FileText,
    title: "Automated Documentation",
    description: "Generate comprehensive anti-drone policies, incident response procedures, and compliance registries in minutes with our intelligent wizard system.",
    link: "#documentation"
  },
  {
    icon: GraduationCap,
    title: "Personnel Training",
    description: "E-learning courses with video content, interactive quizzes, and digital certification for C-UAS operations and incident response.",
    link: "#training"
  },
  {
    icon: ShieldCheck,
    title: "Real-time Compliance",
    description: "Monitor compliance scores, track policy updates, and receive automated reminders to maintain regulatory adherence with NIS2, ISO 27001, and ECSS standards.",
    link: "#compliance"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-background" id="features">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Complete C-UAS Compliance Solution
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to protect critical infrastructure and maintain regulatory compliance
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-8 hover-elevate transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-4 text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {feature.description}
              </p>
              <a
                href={feature.link}
                className="text-primary font-medium hover:underline inline-flex items-center"
                data-testid={`link-feature-${index}`}
              >
                Learn more →
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
