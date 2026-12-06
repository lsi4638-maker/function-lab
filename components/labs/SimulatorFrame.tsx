"use client";

import type { ReactNode } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  RotateCcwIcon,
} from "@/components/icons/LabIcons";
import { PythonCodeViewer } from "@/components/code/PythonCodeViewer";

interface SimulatorFrameProps {
  title: string;
  subtitle: string;
  filename: string;
  code: string;
  activeLine: number | null;
  lineAnnotation?: string;
  stepIndex: number;
  totalSteps: number;
  stepTitle: string;
  stepDescription: string;
  outputs: string[];
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  topControls?: ReactNode;
  extraAction?: ReactNode;
  children: ReactNode;
}

export function SimulatorFrame({
  title,
  subtitle,
  filename,
  code,
  activeLine,
  lineAnnotation,
  stepIndex,
  totalSteps,
  stepTitle,
  stepDescription,
  outputs,
  onPrev,
  onNext,
  onReset,
  topControls,
  extraAction,
  children,
}: SimulatorFrameProps) {
  const isFirst = stepIndex <= 0;
  const isLast = stepIndex >= totalSteps - 1;

  return (
    <div className="space-y-5">
      {/* 상단 제어 바 */}
      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base font-bold text-blue-950">{title}</h3>
            <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800">
              실행 흐름 시뮬레이션
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {extraAction}
          <button
            type="button"
            onClick={onPrev}
            disabled={isFirst}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:text-blue-950 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <ChevronLeftIcon className="h-3.5 w-3.5" />
            <span>이전 단계</span>
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={isLast}
            className="inline-flex items-center gap-1 rounded-lg bg-blue-950 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-900 disabled:cursor-not-allowed disabled:opacity-45"
          >
            <span>다음 단계</span>
            <ChevronRightIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900"
          >
            <RotateCcwIcon className="h-3.5 w-3.5" />
            <span>초기화</span>
          </button>
        </div>
      </div>

      {/* 입력값 조절 또는 모드 전환 슬롯 */}
      {topControls && (
        <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4">
          {topControls}
        </div>
      )}

      {/* 데스크톱 좌우 배치: 좌(코드 + 출력), 우(시각화) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <PythonCodeViewer
            filename={filename}
            code={code}
            activeLine={activeLine}
            lineAnnotation={lineAnnotation}
          />

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                화면 출력 결과 (print)
              </span>
              <span className="text-[11px] font-medium text-slate-500">
                {outputs.length}줄 출력
              </span>
            </div>
            <div className="mt-2 min-h-[60px] rounded-lg border border-slate-200 bg-white p-3 font-mono text-xs leading-relaxed text-slate-900 sm:text-sm">
              {outputs.length > 0 ? (
                outputs.map((line, idx) => (
                  <div key={`${idx}-${line}`} className="animate-value-change rounded px-1.5 py-0.5">
                    {line}
                  </div>
                ))
              ) : (
                <span className="font-sans text-xs text-slate-400">
                  아직 화면에 출력된 내용이 없습니다.
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          {/* 현재 단계 해설 */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-blue-900">{stepTitle}</span>
              <span className="rounded bg-white px-2 py-0.5 text-[11px] font-bold tabular-nums text-blue-700 border border-blue-200">
                단계 {stepIndex + 1} / {totalSteps}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
              {stepDescription}
            </p>
          </div>

          {/* 실행 상태 시각화 캔버스 */}
          <div className="flex-1 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
            {children}
          </div>
        </div>
      </div>

      <p className="text-[11px] text-slate-500">
        * 이 실습 공간은 학습 이해를 돕기 위해 지정된 예제의 실행 순서를 단계별로
        시뮬레이션하여 보여 줍니다.
      </p>
    </div>
  );
}

