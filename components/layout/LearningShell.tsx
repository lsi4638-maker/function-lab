"use client";

import { useState, type ReactNode } from "react";
import { CURRICULUM_ITEMS } from "@/data/curriculum";
import { BottomLessonNav } from "@/components/layout/BottomLessonNav";
import { ChapterSidebar } from "@/components/layout/ChapterSidebar";
import { TopHeader } from "@/components/layout/TopHeader";
import type { CurriculumItem } from "@/types/curriculum";

interface LearningShellProps {
  children: ReactNode;
  activeLessonId?: string;
  current?: CurriculumItem;
  prev?: CurriculumItem | null;
  next?: CurriculumItem | null;
  isOverview?: boolean;
}

export function LearningShell({
  children,
  activeLessonId,
  current,
  prev,
  next,
  isOverview = false,
}: LearningShellProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <div className="learning-shell">
      <TopHeader onOpenMobileMenu={() => setIsMobileOpen(true)} />

      <div className="mx-auto flex w-full max-w-[1640px] flex-1">
        <ChapterSidebar
          activeLessonId={activeLessonId}
          isMobileOpen={isMobileOpen}
          onCloseMobile={() => setIsMobileOpen(false)}
        />

        <div className="learning-main">
          <main className="learning-content">
            <div className="mx-auto w-full max-w-[1340px]">{children}</div>
          </main>

          {!isOverview && <BottomLessonNav
            current={current}
            prev={prev}
            next={next}
            isOverview={isOverview}
            firstLesson={CURRICULUM_ITEMS[0]}
          />}
        </div>
      </div>
    </div>
  );
}

