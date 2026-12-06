"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { CURRICULUM_ITEMS } from "@/data/curriculum";
import {
  calculateProgressPercent,
  getProgressServerSnapshot,
  getProgressSnapshot,
  markLessonCompleted,
  resetLearningProgress,
  saveTestResult,
  setLastVisitedLesson,
  subscribeProgress,
  toggleLessonCompleted,
} from "@/lib/progress";
import type { LearningProgressState, TestResultRecord } from "@/types/progress";

interface ProgressContextValue {
  progress: LearningProgressState;
  completedSet: Set<string>;
  completedCount: number;
  totalCount: number;
  progressPercent: number;
  markCompleted: (id: string) => void;
  toggleCompleted: (id: string) => void;
  setLastVisited: (id: string) => void;
  recordTestResult: (result: TestResultRecord) => void;
  resetProgress: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const progress = useSyncExternalStore(
    subscribeProgress,
    getProgressSnapshot,
    getProgressServerSnapshot
  );

  const value = useMemo<ProgressContextValue>(() => {
    const completedSet = new Set(progress.completedIds);
    const totalCount = CURRICULUM_ITEMS.length;
    const completedCount = CURRICULUM_ITEMS.filter((item) =>
      completedSet.has(item.id)
    ).length;

    return {
      progress,
      completedSet,
      completedCount,
      totalCount,
      progressPercent: calculateProgressPercent(progress.completedIds, totalCount),
      markCompleted: markLessonCompleted,
      toggleCompleted: toggleLessonCompleted,
      setLastVisited: setLastVisitedLesson,
      recordTestResult: saveTestResult,
      resetProgress: resetLearningProgress,
    };
  }, [progress]);

  return (
    <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
  );
}

export function useLearningProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) {
    throw new Error("useLearningProgress must be used within a ProgressProvider.");
  }
  return context;
}

