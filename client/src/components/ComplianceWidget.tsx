import { Card } from "@/components/ui/card";

interface ComplianceWidgetProps {
  score: number;
  label?: string;
}

export default function ComplianceWidget({ score, label = "Compliance Score" }: ComplianceWidgetProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-chart-2";
    if (score >= 50) return "text-chart-3";
    return "text-chart-4";
  };

  const getScoreRingColor = (score: number) => {
    if (score >= 80) return "stroke-chart-2";
    if (score >= 50) return "stroke-chart-3";
    return "stroke-chart-4";
  };

  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <Card className="p-6" data-testid="widget-compliance-score">
      <h3 className="text-sm font-medium text-muted-foreground mb-6">{label}</h3>
      <div className="flex justify-center">
        <div className="relative w-32 h-32">
          <svg className="transform -rotate-90 w-32 h-32">
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-muted"
            />
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className={`${getScoreRingColor(score)} transition-all duration-1000`}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl font-bold ${getScoreColor(score)}`}>{score}%</span>
          </div>
        </div>
      </div>
      <div className="mt-6 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">NIS2</span>
          <span className="font-medium text-foreground">Compliant</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">ISO 27001</span>
          <span className="font-medium text-foreground">Certified</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">ECSS</span>
          <span className="font-medium text-foreground">Active</span>
        </div>
      </div>
    </Card>
  );
}
