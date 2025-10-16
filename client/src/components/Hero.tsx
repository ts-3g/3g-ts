import { Button } from "@/components/ui/button";
import { Shield } from "lucide-react";
import heroDashboard from "@assets/generated_images/Security_dashboard_interface_mockup_f6f94b0a.png";

export default function Hero() {
  const handleStartTrial = () => {
    console.log("Start trial clicked");
  };

  const handleViewDemo = () => {
    console.log("View demo clicked");
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full text-sm font-medium text-primary">
              <Shield className="h-4 w-4" />
              NIS2, ISO 27001 & ECSS Certified
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Comprehensive C-UAS Compliance Management
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
              Automated anti-drone documentation, personnel training, and compliance monitoring for critical infrastructure protection.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={handleStartTrial}
                className="text-base"
                data-testid="button-start-trial"
              >
                Start Free Trial
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleViewDemo}
                className="text-base backdrop-blur-sm bg-background/50"
                data-testid="button-view-demo"
              >
                View Demo
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-lg blur-3xl" />
            <img
              src={heroDashboard}
              alt="C-UAS Compliance Dashboard"
              className="relative rounded-lg border border-border shadow-2xl w-full"
              data-testid="img-hero-dashboard"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
