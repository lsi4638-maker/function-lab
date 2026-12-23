import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LearningShell } from "@/components/layout/LearningShell";
import { ChapterWorkspace } from "@/components/learning/ChapterWorkspace";
import { FinalTestWorkspace } from "@/components/learning/FinalTestWorkspace";
import {
  CURRICULUM_ITEMS,
  getAdjacentCurriculumItems,
  getCurriculumItemById,
} from "@/data/curriculum";

export function generateStaticParams() {
  return CURRICULUM_ITEMS.map((item) => ({
    lessonId: item.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}): Promise<Metadata> {
  const { lessonId } = await params;
  const lesson = getCurriculumItemById(lessonId);

  if (!lesson) {
    return {
      title: "학습 페이지를 찾을 수 없습니다 | Function Lab",
    };
  }

  return {
    title: `${lesson.fullTitle} | Function Lab`,
    description: lesson.summary,
  };
}

type LessonParams = Promise<{ lessonId: string }>;

export default function LearnLessonPage({ params }: { params: LessonParams }) {
  return (
    <Suspense fallback={<p className="learning-content" role="status">실험을 준비하는 중…</p>}>
      <LessonContent params={params} />
    </Suspense>
  );
}

async function LessonContent({
  params,
}: {
  params: Promise<{ lessonId: string }>;
}) {
  const { lessonId } = await params;
  const { current, prev, next } = getAdjacentCurriculumItems(lessonId);

  if (!current) {
    notFound();
  }

  return (
    <LearningShell
      activeLessonId={current.id}
      current={current}
      prev={prev}
      next={next}
    >
      {current.kind === "assessment" ? (
        <FinalTestWorkspace lesson={current} />
      ) : (
        <ChapterWorkspace lesson={current} />
      )}
    </LearningShell>
  );
}

