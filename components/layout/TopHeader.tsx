"use client";

import Link from "next/link";
import { FunctionLabMark, MenuIcon } from "@/components/icons/LabIcons";
import { useLearningProgress } from "@/components/providers/ProgressProvider";

interface TopHeaderProps {
  onOpenMobileMenu: () => void;
}

export function TopHeader({ onOpenMobileMenu }: TopHeaderProps) {
  const { completedCount, totalCount, progressPercent } = useLearningProgress();

  return (
    <header className="course-header sticky top-0 z-30">
      <div className="mx-auto flex h-16 max-w-[1250px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-950"
            aria-label="학습 목차 메뉴 열기" aria-haspopup="dialog"
          >
            <MenuIcon className="h-5 w-5" />
          </button>

          <Link href="/" className="flex min-w-0 items-center gap-3 group">
            <FunctionLabMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="whitespace-nowrap text-base font-bold tracking-tight text-violet-950 sm:text-lg">
                  Function Lab
                </span>
              </div>
            </div>
          </Link>
        </div>

        <div
          className="flex shrink-0 items-center gap-3 sm:gap-4"
          aria-label="전체 학습 진행률"
        >
          <div className="hidden text-right sm:block">
            <p className="text-xs font-medium text-slate-500">학습 진행률</p>
            <p className="text-xs font-semibold text-blue-950">
              {completedCount} / {totalCount} 완료
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className="h-2 w-12 overflow-hidden rounded-full bg-slate-100 sm:w-36"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="전체 학습 진행률 막대"
            >
              <div
                className="h-full rounded-full bg-violet-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="min-w-[2.25rem] text-right text-sm font-bold tabular-nums text-violet-800">
              {progressPercent}%
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

