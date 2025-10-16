import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Clock, Users } from "lucide-react";

interface CourseCardProps {
  title: string;
  description: string;
  image: string;
  duration: string;
  participants: number;
  progress?: number;
}

export default function CourseCard({ title, description, image, duration, participants, progress }: CourseCardProps) {
  const handleEnroll = () => {
    console.log(`Enroll in course: ${title}`);
  };

  const handleContinue = () => {
    console.log(`Continue course: ${title}`);
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all" data-testid={`card-course-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
          data-testid="img-course-thumbnail"
        />
      </div>
      <div className="p-6 space-y-4">
        <div>
          <h3 className="font-semibold text-lg text-foreground mb-2">{title}</h3>
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        </div>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{participants} enrolled</span>
          </div>
        </div>
        {progress !== undefined ? (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium text-foreground">{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" data-testid="progress-course" />
            <Button
              className="w-full"
              onClick={handleContinue}
              data-testid="button-continue-course"
            >
              Continue Course
            </Button>
          </div>
        ) : (
          <Button
            className="w-full"
            variant="outline"
            onClick={handleEnroll}
            data-testid="button-enroll-course"
          >
            Enroll Now
          </Button>
        )}
      </div>
    </Card>
  );
}
