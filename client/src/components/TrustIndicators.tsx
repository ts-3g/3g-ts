import { Shield, Award, FileCheck, Lock } from "lucide-react";

const certifications = [
  { icon: Shield, label: "NIS2 Compliant" },
  { icon: Award, label: "ISO 27001:2022" },
  { icon: FileCheck, label: "ECSS Certified" },
  { icon: Lock, label: "RODO/GDPR" }
];

export default function TrustIndicators() {
  return (
    <section className="py-16 border-y border-border bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <p className="text-center text-sm text-muted-foreground mb-8">
          Trusted by government agencies, critical infrastructure, and industrial facilities
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-3 group"
              data-testid={`cert-${index}`}
            >
              <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <cert.icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <span className="text-sm font-medium text-foreground text-center">
                {cert.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
