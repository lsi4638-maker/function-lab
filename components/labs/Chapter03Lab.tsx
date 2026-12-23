"use client";

import { useState } from "react";
import { Flow, NumberControl, Stage, ValueTile } from "./LabVisuals";
import { SimulatorFrame } from "./SimulatorFrame";
import { usePlayback } from "./usePlayback";

const STEPS = [
  { line: null, caption: "ma와 mb에 들어갈 두 값을 골라 보세요." },
  { line: 1, caption: "첫 번째 인수로 전달할 ma를 준비합니다." },
  { line: 2, caption: "두 번째 인수로 전달할 mb를 준비합니다." },
  { line: 4, caption: "add는 위치 순서대로 ka와 kb를 받습니다." },
  { line: 7, caption: "ka는 ma와, kb는 mb와 같은 숫자 객체를 가리킵니다." },
  { line: 5, caption: "함수 안에서 ka와 kb를 더해 콘솔에 표시합니다." },
];

export function Chapter03Lab() {
  const [ma, setMa] = useState(10);
  const [mb, setMb] = useState(20);
  const playback = usePlayback(STEPS.length);
  const { stepIndex, seek } = playback;
  const step = STEPS[stepIndex];
  const bound = stepIndex >= 4;
  const sum = ma + mb;

  function changeInput(value: number, set: (number: number) => void) {
    if (!Number.isFinite(value)) return;
    set(Math.max(-999, Math.min(999, Math.trunc(value))));
    seek(0);
  }

  return (
    <SimulatorFrame filename="chapter03_params.py" code={`ma = ${ma}
mb = ${mb}

def add(ka, kb):
    print(ka + kb)

add(ma, mb)`}
      activeLine={step.line} stepDescription={step.caption} outputs={stepIndex === 5 ? [String(sum)] : []}
      playback={playback} visualLabel="인수 → 매개변수"
      settings={
        <>
          <NumberControl name="ma" value={ma} onChange={(value) => changeInput(value, setMa)} />
          <NumberControl name="mb" value={mb} tone="amber" onChange={(value) => changeInput(value, setMb)} />
        </>
      }
    >
      <Stage label={bound ? `첫째 ma ${ma} → ka ${ma}, 둘째 mb ${mb} → kb ${mb}` : "아직 인수를 연결하지 않았습니다."}>
        <rect className="lab-zone" x="20" y="41" width="218" height="227" rx="19" />
        <rect className={bound ? "lab-zone lab-zone-active lab-tone-violet" : "lab-zone"} x="403" y="41" width="218" height="227" rx="19" />
        <text className="lab-diagram-caption" x="129" y="72">호출부 · 인수</text>
        <text className="lab-diagram-caption" x="512" y="72">add · 매개변수</text>

        <Flow key={`a-${stepIndex}`} from={[200, 120]} to={[448, 120]} active={bound} pulse={stepIndex === 4} value={ma} />
        <Flow key={`b-${stepIndex}`} from={[200, 208]} to={[448, 208]} tone="amber" active={bound} pulse={stepIndex === 4} value={mb} />
        <text className="lab-diagram-note" x="324" y="102">첫 번째</text>
        <text className="lab-diagram-note" x="324" y="190">두 번째</text>

        <ValueTile x={58} y={91} width={142} label="ma" value={stepIndex >= 1 ? ma : null} changed={stepIndex === 1} />
        <ValueTile x={58} y={179} width={142} label="mb" value={stepIndex >= 2 ? mb : null} tone="amber" changed={stepIndex === 2} />
        <ValueTile x={448} y={91} width={128} label="ka" value={bound ? ma : null} changed={stepIndex === 4} />
        <ValueTile x={448} y={179} width={128} label="kb" value={bound ? mb : null} tone="amber" changed={stepIndex === 4} />
        {stepIndex === 5 && <text className="lab-diagram-note lab-value-enter" x="320" y="274">{ma} + {mb} = {sum}</text>}
      </Stage>
    </SimulatorFrame>
  );
}
