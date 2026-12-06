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
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <TopHeader onOpenMobileMenu={() => setIsMobileOpen(true)} />

      <div className="mx-auto flex w-full max-w-[1440px] flex-1">
        <ChapterSidebar
          activeLessonId={activeLessonId}
          isMobileOpen={isMobileOpen}
          onCloseMobile={() => setIsMobileOpen(false)}
        />

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8 lg:px-10">
            <div className="mx-auto w-full max-w-6xl">{children}</div>
          </main>

          <BottomLessonNav
            current={current}
            prev={prev}
            next={next}
            isOverview={isOverview}
            firstLesson={CURRICULUM_ITEMS[0]}
          />
        </div>
      </div>
    </div>
  );
}

