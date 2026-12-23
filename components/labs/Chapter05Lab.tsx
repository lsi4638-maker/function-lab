"use client";

import { useState } from "react";
import { Flow, NumberControl, Stage, ValueTile } from "./LabVisuals";
import { SimulatorFrame } from "./SimulatorFrame";
import { usePlayback } from "./usePlayback";

type Mode = "return" | "print";

const STEPS = [
  { line: null, caption: "같은 두 입력값으로 return과 print의 경로를 비교해 보세요." },
  { line: 1, caption: "두 함수 모두 같은 위치 인수 a와 b를 받도록 정의합니다." },
  { line: 4, caption: "각 함수에 같은 두 입력값이 전달됩니다." },
  { line: 2, caption: "return은 값을 호출부로 보내고, print는 값을 콘솔에 표시합니다." },
  { line: 4, caption: "return을 사용한 result는 합계, print만 사용한 result는 None입니다." },
  { line: 5, caption: "마지막 print(result)가 각각 저장된 값을 콘솔에 표시합니다." },
];

export function Chapter05Lab() {
  const [mode, setMode] = useState<Mode>("return");
  const [a, setA] = useState(10);
  const [b, setB] = useState(20);
  const playback = usePlayback(STEPS.length);
  const { stepIndex, seek } = playback;
  const step = STEPS[stepIndex];
  const sum = a + b;
  const computed = stepIndex >= 3;
  const assigned = stepIndex >= 4;
  const printed = stepIndex === 5;
  const outputs = mode === "return" ? (printed ? [String(sum)] : []) :
    (printed ? [String(sum), "None"] : computed ? [String(sum)] : []);

  function changeInput(value: number, set: (number: number) => void) {
    if (!Number.isFinite(value)) return;
    set(Math.max(-999, Math.min(999, Math.trunc(value))));
    seek(0);
  }

  function changeMode(value: Mode) {
    setMode(value);
    seek(0);
  }

  return (
    <SimulatorFrame filename={mode === "return" ? "chapter05_return.py" : "chapter05_print_only.py"}
      code={`def add(a, b):
    ${mode === "return" ? "return a + b" : "print(a + b)"}

result = add(${a}, ${b})
print(result)`}
      activeLine={step.line} stepDescription={step.caption} outputs={outputs} playback={playback} visualLabel="계산값의 두 경로"
      settings={
        <>
          <NumberControl name="a" value={a} onChange={(value) => changeInput(value, setA)} />
          <NumberControl name="b" value={b} tone="amber" onChange={(value) => changeInput(value, setB)} />
          <div className="lab-segments" role="group" aria-label="코드와 콘솔 보기">
            <button type="button" aria-pressed={mode === "return"} onClick={() => changeMode("return")}>return</button>
            <button type="button" aria-pressed={mode === "print"} onClick={() => changeMode("print")}>print</button>
          </div>
        </>
      }
    >
      <Stage label={assigned ? `return result ${sum}, print result None` : step.caption}>
        <path className="lab-construction" d="M 26 151 H 614" />
        <text className="lab-diagram-caption" x="158" y="61">return a + b</text>
        <text className="lab-diagram-caption" x="158" y="194">print(a + b)</text>
        <text className="lab-diagram-note" x="476" y="37">호출부의 변수</text>

        <ValueTile x={48} y={77} width={158} label={stepIndex >= 2 ? `${a} + ${b}` : "add(a, b)"} value={computed ? sum : null} tone="mint" changed={stepIndex === 3} />
        <ValueTile x={48} y={213} width={158} label={stepIndex >= 2 ? `${a} + ${b}` : "add(a, b)"} value={computed ? sum : null} tone="amber" changed={stepIndex === 3} />

        <Flow key={`return-${stepIndex}`} from={[206, 105]} to={[420, 105]} tone="mint" active={computed} pulse={stepIndex === 3} value={sum} />
        <Flow key={`print-${stepIndex}`} from={[206, 241]} to={[420, 241]} tone="amber" active={computed} pulse={stepIndex === 3} value={sum} />
        <Flow key={`none-${stepIndex}`} from={[206, 222]} to={[420, 187]} tone="violet" active={assigned} pulse={stepIndex === 4} value="None" />

        <ValueTile x={420} y={77} width={163} label="result" value={assigned ? sum : null} tone="mint" changed={stepIndex === 4} />
        <ValueTile x={420} y={153} height={53} width={163} label="result" value={assigned ? "None" : null} tone="violet" changed={stepIndex === 4} />
        <ValueTile x={420} y={215} height={63} width={163} label="콘솔 출력" value={computed ? (printed ? `${sum}, None` : sum) : null} tone="amber" changed={stepIndex === 3 || printed} />
        {printed && <text className="lab-diagram-note lab-value-enter" x="317" y="132">콘솔 출력 {sum}</text>}
      </Stage>
    </SimulatorFrame>
  );
}
