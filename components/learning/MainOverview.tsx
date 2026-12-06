"use client";

import Link from "next/link";
import { CURRICULUM_ITEMS, getNextRecommendedLesson } from "@/data/curriculum";
import {
  BookOpenIcon,
  CheckIcon,
  ChevronRightIcon,
  ClipboardCheckIcon,
  CodeIcon,
  TerminalIcon,
} from "@/components/icons/LabIcons";
import { useLearningProgress } from "@/components/providers/ProgressProvider";

export function MainOverview() {
  const { progress, completedSet, completedCount, totalCount, progressPercent } =
    useLearningProgress();

  const nextLesson = getNextRecommendedLesson(progress.completedIds);
  const hasStarted = completedCount > 0 || progress.lastVisitedId !== null;
  const resumeLessonId =
    progress.lastVisitedId && !completedSet.has(progress.lastVisitedId)
      ? progress.lastVisitedId
      : nextLesson.id;

  const resumeLesson =
    CURRICULUM_ITEMS.find((item) => item.id === resumeLessonId) ??
    CURRICULUM_ITEMS[0];

  return (
    <div className="space-y-8">
      {/* 메인 히어로 섹션 */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-6">
          <div className="space-y-3">
            <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
              파이썬 기초 인터랙티브 교육 플랫폼
            </span>
            <h1 className="text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">
              Function Lab
            </h1>
            <p className="text-base font-medium text-blue-700 sm:text-lg">
              눈으로 이해하고, 직접 실행하는 파이썬 함수
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              프로그래밍을 처음 접하는 학생도 파이썬 함수의 기본 개념부터 매개변수,
              변수의 범위, 반환값, 컬렉션 자료형 전달까지 단계별로 차근차근 익힐 수
              있도록 설계된 학습 공간입니다.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`/learn/${resumeLesson.id}`}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
            >
              <span>
                {hasStarted
                  ? `이어서 학습하기 (${resumeLesson.code})`
                  : "Chapter 01부터 학습 시작하기"}
              </span>
              <ChevronRightIcon className="h-4 w-4" />
            </Link>

            <Link
              href="/learn/final-test"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-slate-50 hover:text-blue-950"
            >
              <ClipboardCheckIcon className="h-4 w-4 text-blue-600" />
              <span>Final Test 응시하기</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 나의 학습 현황 요약 */}
      <section
        aria-label="나의 학습 현황"
        className="rounded-xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-bold text-blue-950">나의 학습 진행 현황</h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              전체 {totalCount}개 학습 단계 중{" "}
              <span className="font-semibold text-blue-700">
                {completedCount}개
              </span>
              를 완료했습니다.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="h-2.5 w-40 overflow-hidden rounded-full bg-slate-200 sm:w-48">
              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-base font-bold tabular-nums text-blue-950">
              {progressPercent}%
            </span>
          </div>
        </div>
      </section>

      {/* 챕터 구성 방식 안내 */}
      <section aria-label="챕터 학습 구성">
        <h2 className="mb-3 text-base font-bold text-blue-950">
          각 챕터는 세 단계로 구성됩니다
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
              <BookOpenIcon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-blue-950">1. 개념 설명</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              초심자의 눈높이에 맞춘 쉬운 설명과 핵심 요약으로 함수의 동작 원리를
              이해합니다.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
              <CodeIcon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-blue-950">2. 파이썬 코드</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              문법이 강조된 파이썬 코드에서 현재 실행 중인 줄과 예상 결과를 한눈에
              따라갑니다.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
              <TerminalIcon className="h-5 w-5" />
            </div>
            <h3 className="text-sm font-bold text-blue-950">
              3. 인터랙티브 실습 공간
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              입력값을 바꾸고 단계별 버튼을 누르며 변수와 객체의 변화를 시각적으로
              확인합니다.
            </p>
          </div>
        </div>
      </section>

      {/* 전체 커리큘럼 목차 카드 */}
      <section aria-label="전체 학습 목차">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-bold text-blue-950">전체 학습 목차</h2>
          <span className="text-xs font-medium text-slate-500">
            총 6개 챕터 + 최종 평가
          </span>
        </div>

        <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
          {CURRICULUM_ITEMS.map((item) => {
            const isCompleted = completedSet.has(item.id);
            const isAssessment = item.kind === "assessment";

            return (
              <Link
                key={item.id}
                href={`/learn/${item.id}`}
                className="group flex flex-col gap-3 p-4 transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4"
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                      isCompleted
                        ? "border-blue-600 bg-blue-600 text-white"
                        : isAssessment
                          ? "border-blue-950 bg-blue-950 text-white"
                          : "border-slate-300 bg-white text-slate-700 group-hover:border-blue-500 group-hover:text-blue-700"
                    }`}
                  >
                    {isCompleted ? <CheckIcon className="h-3.5 w-3.5" /> : item.order}
                  </span>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-xs font-bold ${
                          isAssessment ? "text-blue-900" : "text-blue-700"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="text-xs text-slate-400">·</span>
                      <span className="text-xs text-slate-500">
                        예상 {item.estimatedMinutes}분
                      </span>
                    </div>
                    <h3 className="mt-0.5 text-sm font-bold text-slate-900 group-hover:text-blue-950 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-end gap-3 pl-10 sm:pl-0">
                  {isAssessment && progress.testResult && (
                    <span className="rounded-md border border-blue-200 bg-white px-2.5 py-1 text-xs font-bold text-blue-950">
                      최근 점수 {progress.testResult.score}/{progress.testResult.total}점
                    </span>
                  )}
                  <span
                    className={`rounded-md border px-2.5 py-1 text-xs font-semibold ${
                      isCompleted
                        ? "border-blue-200 bg-blue-50 text-blue-700"
                        : "border-slate-200 bg-slate-50 text-slate-600"
                    }`}
                  >
                    {isCompleted ? "학습 완료" : "학습 전"}
                  </span>
                  <ChevronRightIcon className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-blue-700" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

