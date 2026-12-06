"use client";

import Link from "next/link";
import { useState } from "react";
import { CURRICULUM_ITEMS } from "@/data/curriculum";
import {
  CheckIcon,
  ClipboardCheckIcon,
  CloseIcon,
  HomeIcon,
} from "@/components/icons/LabIcons";
import { useLearningProgress } from "@/components/providers/ProgressProvider";

interface ChapterSidebarProps {
  activeLessonId?: string;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
}

export function ChapterSidebar({
  activeLessonId,
  isMobileOpen,
  onCloseMobile,
}: ChapterSidebarProps) {
  const { completedSet, completedCount, totalCount, resetProgress } =
    useLearningProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetProgress();
    setConfirmReset(false);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-slate-50/70">
      <div className="overflow-y-auto px-4 py-5">
        <div className="mb-5">
          <Link
            href="/"
            onClick={onCloseMobile}
            className={`flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-sm font-semibold transition-colors ${
              !activeLessonId
                ? "border-blue-200 bg-blue-50 text-blue-950"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:text-blue-950"
            }`}
          >
            <HomeIcon
              className={`h-4 w-4 shrink-0 ${
                !activeLessonId ? "text-blue-600" : "text-slate-500"
              }`}
            />
            <span>학습 개요 (메인)</span>
          </Link>
        </div>

        <div className="mb-2 flex items-center justify-between px-1">
          <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
            학습 목차
          </h2>
          <span className="text-xs font-medium text-slate-500">
            {completedCount}/{totalCount}
          </span>
        </div>

        <nav aria-label="챕터별 학습 메뉴" className="space-y-1.5">
          {CURRICULUM_ITEMS.map((item) => {
            const isActive = activeLessonId === item.id;
            const isCompleted = completedSet.has(item.id);
            const isAssessment = item.kind === "assessment";

            return (
              <Link
                key={item.id}
                href={`/learn/${item.id}`}
                onClick={onCloseMobile}
                aria-current={isActive ? "page" : undefined}
                className={`group flex items-start gap-3 rounded-lg border px-3 py-2.5 transition-colors ${
                  isActive
                    ? "border-blue-600 bg-white text-blue-950 shadow-xs"
                    : "border-transparent bg-transparent text-slate-700 hover:border-slate-200 hover:bg-white hover:text-blue-950"
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold transition-colors ${
                    isCompleted
                      ? "border-blue-600 bg-blue-600 text-white"
                      : isActive
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-300 bg-white text-slate-500 group-hover:border-blue-400"
                  }`}
                >
                  {isCompleted ? (
                    <CheckIcon className="h-3 w-3" />
                  ) : isAssessment ? (
                    <ClipboardCheckIcon className="h-3 w-3" />
                  ) : (
                    item.order
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`text-[11px] font-semibold tracking-wide ${
                        isActive
                          ? "text-blue-700"
                          : isAssessment
                            ? "text-blue-900"
                            : "text-slate-500"
                      }`}
                    >
                      {item.code}
                    </span>
                    {isCompleted && (
                      <span className="text-[11px] font-medium text-blue-600">
                        완료
                      </span>
                    )}
                  </div>
                  <p
                    className={`mt-0.5 text-sm leading-snug ${
                      isActive ? "font-bold text-blue-950" : "font-medium"
                    }`}
                  >
                    {item.title}
                  </p>
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-200 bg-white/80 px-4 py-4">
        <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
          <span>진행 상태</span>
          <span className="font-semibold text-blue-950">
            {completedCount}개 학습 완료
          </span>
        </div>

        {confirmReset ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 rounded-md border border-blue-900 bg-blue-950 px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-blue-900"
            >
              초기화 확인
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
            >
              취소
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={handleReset}
            disabled={completedCount === 0}
            className="w-full rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
          >
            학습 기록 초기화
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* 데스크톱 고정 좌측 사이드바 */}
      <aside className="hidden w-72 shrink-0 border-r border-slate-200 lg:block">
        <div className="sticky top-16 h-[calc(100vh-4rem)]">{sidebarContent}</div>
      </aside>

      {/* 모바일 드로어 사이드바 */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="학습 목차 메뉴">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white shadow-lg">
            <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
              <span className="text-sm font-bold text-blue-950">
                Function Lab 목차
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                aria-label="목차 메뉴 닫기"
              >
                <CloseIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </aside>
        </div>
      )}
    </>
  );
}

