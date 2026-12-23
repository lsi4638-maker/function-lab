"use client";

import { useState } from "react";
import { Flow, NumberControl, Stage, ValueTile } from "./LabVisuals";
import { SimulatorFrame } from "./SimulatorFrame";
import { usePlayback } from "./usePlayback";

const STEPS = [
  { line: null, caption: "입력값을 고르고 double(x)를 실행해 보세요." },
  { line: 1, caption: "두 배 계산을 double이라는 함수 하나로 묶습니다." },
  { line: 5, caption: "호출할 때 입력값이 함수의 매개변수 x에 연결됩니다." },
  { line: 2, caption: "함수 안에서 x에 2를 곱해 result를 만듭니다." },
  { line: 3, caption: "return이 계산값을 호출 위치로 보내 answer에 저장합니다." },
  { line: 6, caption: "print가 answer의 값을 콘솔에 표시합니다." },
];

export function Chapter01Lab() {
  const [input, setInput] = useState(5);
  const playback = usePlayback(STEPS.length);
  const { stepIndex, seek } = playback;
  const step = STEPS[stepIndex];
  const doubled = input * 2;
  const code = `def double(x):
    result = x * 2
    return result

answer = double(${input})
print(answer)`;

  function changeInput(value: number) {
    if (!Number.isFinite(value)) return;
    setInput(Math.max(-99, Math.min(99, Math.trunc(value))));
    seek(0);
  }

  return (
    <SimulatorFrame
      filename="chapter01_machine.py"
      code={code}
      activeLine={step.line}
      stepDescription={step.caption}
      outputs={stepIndex === 5 ? [String(doubled)] : []}
      playback={playback}
      visualLabel="함수 기계"
      settings={
        <>
          <NumberControl name="입력값 x" value={input} onChange={changeInput} limit={99} />
          <div className="lab-segments" role="group" aria-label="예시 입력값">
            {[5, 8, 12].map((value) => (
              <button key={value} type="button" aria-pressed={input === value} onClick={() => changeInput(value)}>{value}</button>
            ))}
          </div>
        </>
      }
    >
      <Stage label={`입력 ${input}, double에서 곱하기 2, ${stepIndex >= 4 ? `반환값 ${doubled}` : "반환 대기"}`}>
        <path className="lab-construction" d="M24 150H616 M320 26V277" />
        <text className="lab-diagram-caption" x="80" y="57">입력</text>
        <text className="lab-diagram-caption" x="320" y="37">처리</text>
        <text className="lab-diagram-caption" x="552" y="57">결과</text>

        <Flow key={`in-${stepIndex}`} from={[133, 138]} to={[227, 138]} active={stepIndex >= 2} pulse={stepIndex === 2} value={input} />
        <Flow key={`out-${stepIndex}`} from={[413, 138]} to={[500, 138]} tone="mint" active={stepIndex >= 4} pulse={stepIndex === 4} value={doubled} />
        <ValueTile x={28} y={106} label="double의 입력" value={input} width={105} height={65} changed={stepIndex === 2} />
        <ValueTile x={500} y={106} label="answer" value={stepIndex >= 4 ? doubled : null} width={105} height={65} tone="mint" changed={stepIndex === 4} />

        <g className={`lab-machine lab-tone-violet ${stepIndex >= 1 ? "lab-machine-ready" : ""} ${stepIndex === 3 ? "lab-machine-running" : ""}`}>
          <path className="lab-machine-shell" d="M227 226V138a93 83 0 0 1 186 0v88Z" />
          <rect className="lab-machine-core" x="249" y="99" width="142" height="82" rx="14" />
          <circle cx="246" cy="207" r="4" fill="currentColor" />
          <text className="lab-machine-name" x="320" y="82">double(x)</text>
          <text key={stepIndex === 3 ? "compute" : "ready"} className={`lab-machine-value ${stepIndex === 3 ? "lab-value-enter" : ""}`} x="320" y="149">
            {stepIndex === 3 ? `${input} × 2` : "× 2"}
          </text>
          <text className="lab-node-label" x="320" y="207">{stepIndex >= 3 ? `result = ${doubled}` : stepIndex >= 2 ? `x = ${input}` : "x * 2"}</text>
        </g>

        {stepIndex >= 1 && <path className="lab-construction" d="M 320 226 V 249 M 169 255 V 249 H 471 V 255" />}
        <text className="lab-diagram-note" x="320" y="243">{stepIndex === 0 ? "매번 같은 계산" : "함수 하나를 여러 번 사용"}</text>
        {[5, 8, 12].map((value, i) => (
          <g key={value} className={input === value && stepIndex >= 2 ? "lab-tone-mint" : "lab-tone-sky"}>
            <rect className="lab-node" x={99 + i * 151} y="255" width="140" height="29" rx="8" />
            <text key={stepIndex === 0 ? "repeat" : "reuse"} className={stepIndex === 1 ? "lab-reuse-label lab-value-enter" : "lab-reuse-label"} x={169 + i * 151} y="274">
              {stepIndex === 0 ? `${value} × 2` : `double(${value}) → ${value * 2}`}
            </text>
          </g>
        ))}
      </Stage>
    </SimulatorFrame>
  );
}
