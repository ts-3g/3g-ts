import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic Defense",
    price: "2,400",
    period: "year",
    description: "Essential documentation and compliance tools",
    features: [
      "Automated policy generation",
      "Incident response procedures",
      "Compliance registry templates",
      "Document management system",
      "Email support",
      "1 year access"
    ],
    cta: "Start Basic Plan",
    highlighted: false
  },
  {
    name: "Full Defense",
    price: "3,600",
    period: "year",
    description: "Complete compliance and training solution",
    features: [
      "Everything in Basic Defense",
      "Unlimited personnel training",
      "Interactive e-learning courses",
      "Digital certification (C-ADO)",
      "Compliance score monitoring",
      "Policy update reminders",
      "Priority support",
      "Advanced analytics"
    ],
    cta: "Start Full Defense",
    highlighted: true
  }
];

export default function Pricing() {
  const handleSelectPlan = (planName: string) => {
    console.log(`Selected plan: ${planName}`);
  };

  return (
    <section className="py-24 bg-muted/30" id="pricing">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Choose Your Defense Plan
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Flexible pricing for organizations of all sizes
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 relative ${plan.highlighted ? 'border-primary shadow-xl' : ''}`}
              data-testid={`card-pricing-${index}`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm font-medium">
                  Recommended
                </div>
              )}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">PLN / {plan.period}</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="w-full"
                variant={plan.highlighted ? "default" : "outline"}
                size="lg"
                onClick={() => handleSelectPlan(plan.name)}
                data-testid={`button-select-plan-${index}`}
              >
                {plan.cta}
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
