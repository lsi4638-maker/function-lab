import { LearningShell } from "@/components/layout/LearningShell";
import { MainOverview } from "@/components/learning/MainOverview";

export default function HomePage() {
  return (
    <LearningShell isOverview>
      <MainOverview />
    </LearningShell>
  );
}
