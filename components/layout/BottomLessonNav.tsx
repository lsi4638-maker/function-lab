"use client";

import Link from "next/link";
import {
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/components/icons/LabIcons";
import { useLearningProgress } from "@/components/providers/ProgressProvider";
import type { CurriculumItem } from "@/types/curriculum";

interface BottomLessonNavProps {
  current?: CurriculumItem;
  prev?: CurriculumItem | null;
  next?: CurriculumItem | null;
  isOverview?: boolean;
  firstLesson?: CurriculumItem;
}

export function BottomLessonNav({
  current,
  prev,
  next,
  isOverview = false,
  firstLesson,
}: BottomLessonNavProps) {
  const { completedSet, toggleCompleted } = useLearningProgress();

  if (isOverview && firstLesson) {
    return (
      <footer className="border-t border-slate-200 bg-white px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-[1340px] items-center justify-between gap-4">
          <span className="text-xs font-medium text-slate-500 sm:text-sm">
            학습 목차에서 원하는 챕터를 선택하거나 첫 챕터부터 시작하세요.
          </span>
          <Link
            href={`/learn/${firstLesson.id}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
          >
            <span>다음 학습: {firstLesson.code}</span>
            <ChevronRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </footer>
    );
  }

  if (!current) return null;

  const isCompleted = completedSet.has(current.id);

  return (
    <footer className="border-t border-slate-200 bg-white px-4 py-2.5 sm:px-6">
      <div className="mx-auto flex max-w-[1340px] flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center justify-between gap-3 sm:justify-start">
          {prev ? (
            <Link
              href={`/learn/${prev.id}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-slate-50 hover:text-blue-950"
            >
              <ChevronLeftIcon className="h-4 w-4 text-slate-500" />
              <div className="text-left">
                <span className="block text-[11px] font-medium text-slate-500">
                  이전 학습
                </span>
                <span className="block font-semibold text-slate-900">
                  {prev.code}
                </span>
              </div>
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-blue-300 hover:bg-slate-50 hover:text-blue-950"
            >
              <ChevronLeftIcon className="h-4 w-4 text-slate-500" />
              <div className="text-left">
                <span className="block text-[11px] font-medium text-slate-500">
                  이전 화면
                </span>
                <span className="block font-semibold text-slate-900">
                  학습 개요
                </span>
              </div>
            </Link>
          )}

          <button
            type="button"
            onClick={() => toggleCompleted(current.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition-colors sm:hidden ${
              isCompleted
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-950"
            }`}
          >
            <CheckIcon className="h-4 w-4" />
            <span>{isCompleted ? "완료됨" : "완료 표시"}</span>
          </button>
        </div>

        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => toggleCompleted(current.id)}
            className={`hidden items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors sm:inline-flex ${
              isCompleted
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-950"
            }`}
          >
            <CheckIcon className="h-4 w-4" />
            <span>{isCompleted ? "학습 완료됨" : "학습 완료 표시"}</span>
          </button>

          {next ? (
            <Link
              href={`/learn/${next.id}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900 sm:w-auto"
            >
              <div className="text-right">
                <span className="block text-[11px] font-normal text-blue-200">
                  다음 학습
                </span>
                <span className="block font-semibold">{next.code}</span>
              </div>
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          ) : (
            <Link
              href="/"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 sm:w-auto"
            >
              <span>전체 학습 개요로 이동</span>
              <ChevronRightIcon className="h-4 w-4" />
            </Link>
          )}
        </div>
      </div>
    </footer>
  );
}

