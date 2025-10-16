import CourseCard from '../CourseCard';
import courseImage from '@assets/generated_images/Security_training_course_image_a3ee87c3.png';

export default function CourseCardExample() {
  return (
    <div className="p-8 bg-background max-w-md">
      <CourseCard
        title="C-UAS Fundamentals"
        description="Learn the basics of anti-drone systems, threat detection, and response procedures for critical infrastructure protection."
        image={courseImage}
        duration="2 hours"
        participants={248}
        progress={65}
      />
    </div>
  );
}
