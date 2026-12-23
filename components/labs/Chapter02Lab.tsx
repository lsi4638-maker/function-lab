"use client";

import { useState } from "react";
import { Flow, Stage } from "./LabVisuals";
import { SimulatorFrame } from "./SimulatorFrame";
import { usePlayback } from "./usePlayback";

const CODE = `def hello():
    print("안녕하세요!")

hello()
pass  # 호출 다음 줄`;

const STEPS = [
  { line: null, caption: "위에서 아래로 시작합니다. hello는 아직 정의되지 않았습니다." },
  { line: 1, caption: "def가 hello 함수를 등록합니다. 콘솔은 아직 비어 있습니다." },
  { line: 4, caption: "hello()를 만나면 실행 흐름이 함수 안으로 이동합니다." },
  { line: 2, caption: "함수 본문의 print가 인사말을 콘솔에 표시합니다." },
  { line: 5, caption: "함수가 끝나면 호출한 곳의 다음 줄에서 실행을 이어갑니다." },
];

const SYNTAX = [
  { token: "def", name: "정의 키워드", hint: "파이썬에 지금부터 함수를 정의한다고 알립니다." },
  { token: "hello", name: "함수 이름", hint: "호출할 때 이 이름을 사용합니다." },
  { token: "()", name: "괄호", hint: "매개변수를 적는 자리입니다. 받을 값이 없어도 필요합니다." },
  { token: ":", name: "콜론", hint: "헤더를 마치고 본문이 시작됨을 표시합니다." },
  { token: "↳ print(…)", name: "들여쓰기", hint: "공백 네 칸으로 이 코드가 함수 본문에 속함을 표시합니다." },
];

export function Chapter02Lab() {
  const [syntax, setSyntax] = useState<number | null>(null);
  const playback = usePlayback(STEPS.length);
  const { stepIndex, playFrom } = playback;
  const step = STEPS[stepIndex];

  return (
    <SimulatorFrame filename="chapter02_hello.py" code={CODE} activeLine={step.line}
      stepDescription={step.caption} outputs={stepIndex >= 3 ? ["안녕하세요!"] : []}
      playback={playback} visualLabel="코드 실행 경로"
      settings={<button type="button" className="lab-secondary" onClick={() => playFrom(2)}>hello() 호출 실행</button>}
    >
      <Stage label={step.caption}>
        <text className="lab-diagram-caption" x="130" y="47">호출 위치</text>
        <text className="lab-diagram-caption" x="476" y="47">함수 보관함</text>

        <Flow key={`call-${stepIndex}`} from={[215, 111]} to={[376, 111]} active={stepIndex >= 2} pulse={stepIndex === 2} />
        <Flow key={`back-${stepIndex}`} from={[376, 216]} to={[215, 216]} tone="mint" active={stepIndex === 4} pulse={stepIndex === 4} />
        <Flow key={`body-${stepIndex}`} from={[476, 135]} to={[476, 166]} tone="violet"
          path="M 476 135 V 166" active={stepIndex >= 3} pulse={stepIndex === 3} />

        <g className="lab-tone-sky">
          <rect className={stepIndex === 2 ? "lab-node lab-node-active" : "lab-node"} x="45" y="82" width="170" height="60" rx="12" />
          <text className="lab-node-value" x="130" y="120">hello()</text>
        </g>
        <g className="lab-tone-mint">
          <rect className={stepIndex === 4 ? "lab-node lab-node-active" : "lab-node lab-node-empty"} x="45" y="185" width="170" height="61" rx="12" />
          <text className="lab-node-value" x="130" y="223">다음 줄</text>
        </g>
        <g className={`lab-tone-violet lab-scope ${stepIndex === 0 ? "lab-scope-idle" : ""} ${stepIndex === 1 ? "lab-scope-open" : ""}`}>
          <rect className="lab-zone" x="376" y="67" width="200" height="182" rx="20" />
          <text className="lab-machine-name" x="476" y="112">def hello()</text>
          <rect className={stepIndex === 3 ? "lab-node lab-node-active" : "lab-node lab-node-empty"} x="399" y="166" width="154" height="57" rx="10" />
          <text className="lab-node-value" x="476" y="202">print(…)</text>
        </g>
        <text className="lab-diagram-note" x="317" y="101">호출</text>
        <text className="lab-diagram-note" x="317" y="204">복귀</text>
      </Stage>
      <div className="lab-syntax">
        <div className="lab-syntax-tokens" role="group" aria-label="함수 문법 도움말">
          {SYNTAX.map(({ token, name }, index) => (
            <button key={token} type="button" aria-label={name} aria-pressed={syntax === index}
              onClick={() => setSyntax(syntax === index ? null : index)}>{token}</button>
          ))}
        </div>
        <p aria-live="polite">{syntax === null ? "코드 요소를 선택해 역할을 확인하세요." : SYNTAX[syntax].hint}</p>
      </div>
    </SimulatorFrame>
  );
}
