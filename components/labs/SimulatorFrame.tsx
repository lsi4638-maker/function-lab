"use client";

import type { CSSProperties, ReactNode } from "react";
import { PythonCodeViewer } from "@/components/code/PythonCodeViewer";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  PlayIcon,
  RotateCcwIcon,
  TerminalIcon,
} from "@/components/icons/LabIcons";
import type { Playback } from "./usePlayback";

interface SimulatorFrameProps {
  filename: string;
  code: string;
  activeLine: number | null;
  stepDescription: string;
  outputs: string[];
  playback: Playback;
  visualLabel: string;
  settings?: ReactNode;
  children: ReactNode;
}

export function SimulatorFrame({
  filename, code, activeLine, stepDescription, outputs, playback, visualLabel, settings, children,
}: SimulatorFrameProps) {
  const { stepIndex, totalSteps, isPlaying, speed, setSpeed, seek, toggle } = playback;

  return (
    <section className="lab-simulator" aria-label="파이썬 실행 시뮬레이터">
      <div className="lab-toolbar">
        <div className="lab-transport" role="group" aria-label="재생 제어">
          <button type="button" className="lab-play" onClick={toggle}>
            {isPlaying ? (
              <svg viewBox="0 0 20 20" aria-hidden="true" fill="currentColor"><path d="M5 3h3v14H5zm7 0h3v14h-3z" /></svg>
            ) : <PlayIcon aria-hidden="true" />}
            {isPlaying ? "일시 정지" : "자동 실행"}
          </button>
          <button type="button" className="lab-icon-button" title="이전 단계" aria-label="이전 단계" disabled={stepIndex === 0} onClick={() => seek(stepIndex - 1)}>
            <ChevronLeftIcon aria-hidden="true" />
          </button>
          <button type="button" className="lab-icon-button" title="다음 단계" aria-label="다음 단계" disabled={stepIndex === totalSteps - 1} onClick={() => seek(stepIndex + 1)}>
            <ChevronRightIcon aria-hidden="true" />
          </button>
          <button type="button" className="lab-icon-button" title="초기화" aria-label="초기화" onClick={() => seek(0)}>
            <RotateCcwIcon aria-hidden="true" />
          </button>
          <select className="lab-speed" aria-label="재생 속도" value={speed} onChange={(event) => setSpeed(Number(event.target.value))}>
            <option value={0.5}>0.5×</option>
            <option value={1}>1×</option>
            <option value={2}>2×</option>
          </select>
        </div>
        {settings && <div className="lab-settings">{settings}</div>}
      </div>

      <div className="lab-grid">
        <section className="lab-stage" aria-label={visualLabel} style={{ "--lab-motion": `${560 / speed}ms` } as CSSProperties}>
          <header className="lab-stage-header">
            <span><i aria-hidden="true" /> {visualLabel}</span>
            <span className="lab-stage-step">{String(stepIndex + 1).padStart(2, "0")} <b>/</b> {String(totalSteps).padStart(2, "0")}</span>
          </header>
          <div className="lab-stage-content">{children}</div>
          <div className="lab-timeline">
            <div className="lab-timeline-steps" role="group" aria-label="실행 단계">
              {Array.from({ length: totalSteps }, (_, index) => (
                <button key={index} type="button" title={`${index + 1}단계`} aria-label={`${index + 1}단계로 이동`}
                  aria-current={index === stepIndex ? "step" : undefined} data-passed={index <= stepIndex} onClick={() => seek(index)} />
              ))}
            </div>
            <p aria-live="polite">{stepDescription}</p>
          </div>
        </section>
        <div className="lab-source">
          <PythonCodeViewer filename={filename} code={code} activeLine={activeLine} />
          <section aria-label="출력 콘솔" className="lab-console">
            <h2><TerminalIcon aria-hidden="true" /> 콘솔 <span>stdout</span></h2>
            <div className="lab-console-lines" role="log" aria-live="polite">
              {outputs.length === 0 ? <span className="lab-console-empty">출력 대기 중</span> : outputs.map((line, index) => (
                <div key={`${index}-${line}`} className="lab-console-line">
                  <span aria-hidden="true">›</span> {line}
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

    </section>
  );
}
