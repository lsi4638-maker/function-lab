"use client";

import { useEffect } from "react";
import {
  BookOpenIcon,
  CheckIcon,
  TerminalIcon,
} from "@/components/icons/LabIcons";
import { Chapter01Lab } from "@/components/labs/Chapter01Lab";
import { Chapter02Lab } from "@/components/labs/Chapter02Lab";
import { Chapter03Lab } from "@/components/labs/Chapter03Lab";
import { Chapter04Lab } from "@/components/labs/Chapter04Lab";
import { Chapter05Lab } from "@/components/labs/Chapter05Lab";
import { Chapter06Lab } from "@/components/labs/Chapter06Lab";
import { useLearningProgress } from "@/components/providers/ProgressProvider";
import type { CurriculumItem } from "@/types/curriculum";

interface ChapterWorkspaceProps {
  lesson: CurriculumItem;
}

function renderChapterLab(lessonId: string) {
  switch (lessonId) {
    case "chapter-01":
      return <Chapter01Lab />;
    case "chapter-02":
      return <Chapter02Lab />;
    case "chapter-03":
      return <Chapter03Lab />;
    case "chapter-04":
      return <Chapter04Lab />;
    case "chapter-05":
      return <Chapter05Lab />;
    case "chapter-06":
      return <Chapter06Lab />;
    default:
      return null;
  }
}

export function ChapterWorkspace({ lesson }: ChapterWorkspaceProps) {
  const { completedSet, toggleCompleted, setLastVisited } = useLearningProgress();
  const isCompleted = completedSet.has(lesson.id);

  useEffect(() => {
    setLastVisited(lesson.id);
  }, [lesson.id, setLastVisited]);

  return (
    <article className="space-y-8">
      {/* 챕터 헤더 및 학습 목표 */}
      <header className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-blue-950 px-2.5 py-1 text-xs font-bold tracking-wide text-white">
              {lesson.code}
            </span>
            <span className="text-xs font-medium text-slate-500">
              예상 학습 시간 약 {lesson.estimatedMinutes}분
            </span>
          </div>

          <button
            type="button"
            onClick={() => toggleCompleted(lesson.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              isCompleted
                ? "border-blue-600 bg-blue-50 text-blue-700"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-950"
            }`}
          >
            <CheckIcon className="h-3.5 w-3.5" />
            <span>{isCompleted ? "학습 완료됨" : "학습 완료 표시"}</span>
          </button>
        </div>

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-blue-950 sm:text-3xl">
          {lesson.title}
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
          {lesson.summary}
        </p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
          <h2 className="text-xs font-bold tracking-wider text-blue-950 uppercase">
            이번 챕터 학습 목표
          </h2>
          <ul className="mt-2.5 space-y-2">
            {lesson.learningObjectives.map((objective, idx) => (
              <li
                key={objective}
                className="flex items-start gap-2.5 text-sm text-slate-700"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white text-[11px] font-bold text-blue-700">
                  {idx + 1}
                </span>
                <span>{objective}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* 섹션 1: 개념 설명 */}
      <section
        aria-labelledby="section-concept"
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="mb-5 flex items-center gap-2.5 border-b border-slate-100 pb-4">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
            <BookOpenIcon className="h-4 w-4" />
          </span>
          <div>
            <span className="block text-[11px] font-bold tracking-wider text-blue-700 uppercase">
              Section 01
            </span>
            <h2 id="section-concept" className="text-lg font-bold text-blue-950">
              개념 설명
            </h2>
          </div>
        </div>

        <div className="space-y-6">
          {lesson.concepts?.map((block) => (
            <div key={block.id} className="space-y-3">
              <h3 className="text-base font-bold text-slate-900">
                {block.title}
              </h3>
              <div className="space-y-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {block.bullets && block.bullets.length > 0 && (
                <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                  {block.bullets.map((bullet) => (
                    <div
                      key={bullet.label}
                      className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3"
                    >
                      <p className="text-xs font-bold text-blue-950">
                        {bullet.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        {bullet.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {block.keyPoint && (
                <div className="rounded-lg border-l-4 border-blue-600 bg-blue-50/70 px-4 py-3">
                  <p className="text-xs font-bold text-blue-900">핵심 정리</p>
                  <p className="mt-1 text-sm font-medium text-blue-950">
                    {block.keyPoint}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 섹션 2: 파이썬 코드 및 인터랙티브 실습 공간 */}
      <section
        aria-labelledby="section-lab"
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-blue-100 bg-blue-50 text-blue-700">
              <TerminalIcon className="h-4 w-4" />
            </span>
            <div>
              <span className="block text-[11px] font-bold tracking-wider text-blue-700 uppercase">
                Section 02
              </span>
              <h2 id="section-lab" className="text-lg font-bold text-blue-950">
                파이썬 코드 &amp; 인터랙티브 실습 공간
              </h2>
            </div>
          </div>

          {lesson.interactiveLab && (
            <span className="rounded border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-800">
              단계별 실행 시각화 지원
            </span>
          )}
        </div>

        {renderChapterLab(lesson.id)}
      </section>
    </article>
  );
}
