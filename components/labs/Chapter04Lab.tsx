"use client";

import { useState } from "react";
import { Flow, NumberControl, Stage, ValueTile } from "./LabVisuals";
import { SimulatorFrame } from "./SimulatorFrame";
import { usePlayback } from "./usePlayback";

const STEPS = [
  { line: null, caption: "함수 밖에서 시작합니다. 지역 변수는 아직 없습니다." },
  { line: 1, caption: "전역 변수 ma에 첫 번째 값을 저장합니다." },
  { line: 2, caption: "전역 변수 mb에 두 번째 값을 저장합니다." },
  { line: 4, caption: "전역 영역에 fsw 함수를 정의합니다." },
  { line: 10, caption: "fsw를 호출하면 지역 영역이 열리고 ka와 kb가 연결됩니다." },
  { line: 5, caption: "temp가 지금 ka가 가리키는 값을 보관합니다." },
  { line: 6, caption: "ka를 kb와 같은 값으로 연결합니다." },
  { line: 7, caption: "kb를 temp에 보관한 값으로 다시 연결합니다." },
  { line: 8, caption: "함수 안에서 교환된 ka와 kb를 출력합니다." },
  { line: 10, caption: "함수가 끝나면서 지역 변수 영역이 사라집니다." },
  { line: 11, caption: "함수 밖에서 원래 ma와 mb를 출력합니다." },
];

export function Chapter04Lab() {
  const [ma, setMa] = useState(10);
  const [mb, setMb] = useState(20);
  const playback = usePlayback(STEPS.length);
  const { stepIndex, seek } = playback;
  const step = STEPS[stepIndex];
  const local = stepIndex >= 4 && stepIndex <= 8;
  const ka = stepIndex >= 6 ? mb : ma;
  const kb = stepIndex >= 7 ? ma : mb;
  const outputs = stepIndex >= 8 ? [`${mb} ${ma}`] : [];
  if (stepIndex === 10) outputs.push(`${ma} ${mb}`);

  function changeInput(value: number, set: (number: number) => void) {
    if (!Number.isFinite(value)) return;
    set(Math.max(-999, Math.min(999, Math.trunc(value))));
    seek(0);
  }

  return (
    <SimulatorFrame filename="chapter04_swap_scope.py" code={`ma = ${ma}
mb = ${mb}

def fsw(ka, kb):
    temp = ka
    ka = kb
    kb = temp
    print(ka, kb)

fsw(ma, mb)
print(ma, mb)`}
      activeLine={step.line} stepDescription={step.caption} outputs={outputs} playback={playback} visualLabel="전역과 지역의 경계"
      settings={
        <>
          <NumberControl name="ma" value={ma} onChange={(value) => changeInput(value, setMa)} />
          <NumberControl name="mb" value={mb} tone="amber" onChange={(value) => changeInput(value, setMb)} />
        </>
      }
    >
      <Stage label={local ? `전역 ma ${ma}, mb ${mb}. 지역 ka ${ka}, kb ${kb}.` : step.caption}>
        <rect className="lab-zone lab-tone-sky" x="18" y="37" width="198" height="197" rx="42" />
        <text className="lab-diagram-caption" x="117" y="66">전역 · 함수 밖</text>
        <ValueTile x={54} y={81} width={126} label="ma" value={stepIndex >= 1 ? ma : null} changed={stepIndex === 1} />
        <ValueTile x={54} y={156} width={126} label="mb" value={stepIndex >= 2 ? mb : null} tone="amber" changed={stepIndex === 2} />

        <g className={`lab-tone-violet lab-scope ${local ? "" : "lab-scope-idle"} ${stepIndex === 4 ? "lab-scope-open" : ""} ${stepIndex === 9 ? "lab-scope-close" : ""}`}>
          <rect className={local ? "lab-zone lab-zone-active" : "lab-zone"} x="276" y="37" width="346" height="197" rx="64" />
          <text className="lab-diagram-caption" x="449" y="66">지역 · fsw(ka, kb)</text>
          {!local && <text className="lab-diagram-note" x="449" y="147">{stepIndex >= 9 ? "지역 영역 종료" : "함수 호출 대기"}</text>}
        </g>

        {local && (
          <>
            {stepIndex === 4 && (
              <>
                <Flow from={[180, 110]} to={[302, 110]} active pulse value={ma} />
                <Flow from={[180, 185]} to={[485, 110]} tone="amber" active pulse value={mb}
                  path="M 180 185 H 236 Q 258 185 258 163 V 83 Q 258 75 271 75 H 448 Q 472 75 485 110" />
              </>
            )}
            {stepIndex === 5 && <Flow from={[360, 139]} to={[420, 160]} active pulse value={ma} />}
            {stepIndex === 6 && <Flow from={[485, 110]} to={[418, 110]} tone="amber" active pulse value={mb} />}
            {stepIndex === 7 && <Flow from={[502, 187]} to={[544, 139]} active pulse value={ma} />}
            <ValueTile x={302} y={81} width={116} label="ka" value={ka} tone={stepIndex >= 6 ? "amber" : "sky"} changed={stepIndex === 4 || stepIndex === 6} />
            <ValueTile x={485} y={81} width={116} label="kb" value={kb} tone={stepIndex >= 7 ? "sky" : "amber"} changed={stepIndex === 4 || stepIndex === 7} />
            <ValueTile x={386} y={160} width={116} label="temp" value={stepIndex >= 5 ? ma : null} changed={stepIndex === 5} />
          </>
        )}

        <text className="lab-diagram-note" x="117" y="259">함수 밖 출력</text>
        <text className="lab-diagram-note" x="449" y="259">함수 안 출력</text>
        <text className={`lab-result-line ${stepIndex === 10 ? "lab-value-enter" : ""}`} x="117" y="283">{outputs[1] ?? "—"}</text>
        <text className={`lab-result-line ${stepIndex === 8 ? "lab-value-enter" : ""}`} x="449" y="283">{outputs[0] ?? "—"}</text>
      </Stage>
    </SimulatorFrame>
  );
}
