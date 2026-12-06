"use client";

import { useState } from "react";
import { PlayIcon } from "@/components/icons/LabIcons";
import { SimulatorFrame } from "@/components/labs/SimulatorFrame";

const CHAPTER02_CODE = `def hello():
    print("안녕하세요!")

hello()`;

interface Chapter02Step {
  activeLine: number | null;
  lineAnnotation?: string;
  title: string;
  description: string;
  isDefined: boolean;
  isCalling: boolean;
  callCount: number;
  outputs: string[];
}

const STEPS: Chapter02Step[] = [
  {
    activeLine: null,
    title: "실행 전 상태",
    description:
      "아직 hello 함수가 만들어지기 전입니다. '다음 단계'를 눌러 함수 정의부터 실행해 보세요.",
    isDefined: false,
    isCalling: false,
    callCount: 0,
    outputs: [],
  },
  {
    activeLine: 1,
    lineAnnotation: "정의만 수행",
    title: "1단계: def hello(): 로 함수 정의하기",
    description:
      "def 키워드로 hello 라는 이름의 함수를 등록합니다. 중요! 함수를 정의하는 것만으로는 2번 줄의 print 문이 실행되지 않으므로 화면 출력은 비어 있습니다.",
    isDefined: true,
    isCalling: false,
    callCount: 0,
    outputs: [],
  },
  {
    activeLine: 4,
    lineAnnotation: "함수 호출",
    title: "2단계: hello() 로 함수 호출하기",
    description:
      "4번 줄에서 hello() 를 호출했습니다. 이제 프로그램 실행 흐름이 정의해 두었던 1번 줄의 함수 내부로 점프합니다.",
    isDefined: true,
    isCalling: true,
    callCount: 1,
    outputs: [],
  },
  {
    activeLine: 2,
    lineAnnotation: "내부 코드 실행",
    title: "3단계: 함수 내부 코드 실행 및 화면 출력",
    description:
      '들여쓰기된 2번 줄 print("안녕하세요!") 가 실행되어 비로소 화면에 인사말이 출력됩니다.',
    isDefined: true,
    isCalling: true,
    callCount: 1,
    outputs: ["안녕하세요!"],
  },
];

const SYNTAX_PARTS = [
  {
    token: "def",
    role: "정의 키워드",
    detail: "지금부터 새로운 함수를 만든다는 뜻입니다.",
  },
  {
    token: "hello",
    role: "함수 이름",
    detail: "나중에 호출할 때 사용할 함수의 이름입니다.",
  },
  {
    token: "()",
    role: "괄호",
    detail: "입력값을 받는 자리이며, 입력이 없어도 반드시 씁니다.",
  },
  {
    token: ":",
    role: "콜론",
    detail: "함수 머리가 끝나고 다음 줄부터 본문이 시작됨을 알립니다.",
  },
  {
    token: '    print("...")',
    role: "들여쓰기",
    detail: "공백 4칸만큼 들여 쓴 코드만 이 함수의 내용으로 인정됩니다.",
  },
];

export function Chapter02Lab() {
  const [stepIndex, setStepIndex] = useState(0);
  const currentStep = STEPS[stepIndex] ?? STEPS[0];

  const handleDirectCall = () => {
    setStepIndex(STEPS.length - 1);
  };

  return (
    <div className="space-y-6">
      <SimulatorFrame
        title="함수 정의와 호출 차이 시뮬레이터"
        subtitle="def로 정의한 시점에는 출력이 없고, hello()로 호출할 때 내부 코드가 실행되는 과정을 확인하세요."
        filename="chapter02_hello.py"
        code={CHAPTER02_CODE}
        activeLine={currentStep.activeLine}
        lineAnnotation={currentStep.lineAnnotation}
        stepIndex={stepIndex}
        totalSteps={STEPS.length}
        stepTitle={currentStep.title}
        stepDescription={currentStep.description}
        outputs={currentStep.outputs}
        onPrev={() => setStepIndex((prev) => Math.max(0, prev - 1))}
        onNext={() =>
          setStepIndex((prev) => Math.min(STEPS.length - 1, prev + 1))
        }
        onReset={() => setStepIndex(0)}
        extraAction={
          <button
            type="button"
            onClick={handleDirectCall}
            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700 transition-colors hover:bg-blue-100"
          >
            <PlayIcon className="h-3.5 w-3.5" />
            <span>hello() 호출 실행</span>
          </button>
        }
      >
        <div className="space-y-5">
          {/* 함수 정의 상태 vs 호출 실행 상태 */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div
              key={`def-${currentStep.isDefined}`}
              className={`rounded-xl border p-4 transition-colors ${
                stepIndex === 1
                  ? "animate-value-change border-blue-500"
                  : currentStep.isDefined
                    ? "border-blue-200 bg-blue-50/40"
                    : "border-slate-200 bg-slate-50"
              }`}
            >
              <span className="text-[11px] font-bold tracking-wide text-blue-700 uppercase">
                1. 함수 보관함 (메모리)
              </span>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-mono text-sm font-bold text-blue-950">
                  hello()
                </span>
                <span
                  className={`rounded px-2 py-0.5 text-xs font-semibold ${
                    currentStep.isDefined
                      ? "bg-blue-950 text-white"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {currentStep.isDefined ? "정의 완료" : "미정의"}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {currentStep.isDefined
                  ? '호출되면 print("안녕하세요!") 를 실행할 준비가 되었습니다.'
                  : "아직 함수가 등록되지 않았습니다."}
              </p>
            </div>

            <div
              key={`call-${currentStep.isCalling}-${stepIndex}`}
              className={`rounded-xl border p-4 transition-colors ${
                currentStep.isCalling
                  ? "animate-value-change border-blue-600"
                  : "border-slate-200 bg-slate-50"
              }`}
            >
              <span className="text-[11px] font-bold tracking-wide text-blue-700 uppercase">
                2. 호출 및 실행 상태
              </span>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-sm font-bold text-blue-950">
                  실행 횟수
                </span>
                <span className="font-mono text-lg font-bold text-blue-700">
                  {currentStep.callCount}회
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                {stepIndex === 1
                  ? "정의만 했으므로 함수 내부 코드는 아직 실행되지 않았습니다."
                  : currentStep.isCalling
                    ? "hello() 호출을 통해 함수 내부로 이동하여 실행 중입니다."
                    : "아직 함수를 호출하지 않았습니다."}
              </p>
            </div>
          </div>

          {/* 문법 구성 요소 분해 카드 */}
          <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h4 className="text-xs font-bold tracking-wider text-blue-950 uppercase">
              문법 요소별 역할 한눈에 보기
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SYNTAX_PARTS.map((part) => (
                <div
                  key={part.token}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-2.5"
                >
                  <div className="flex items-center gap-2">
                    <code className="rounded bg-slate-900 px-1.5 py-0.5 font-mono text-xs font-semibold text-sky-300">
                      {part.token}
                    </code>
                    <span className="text-xs font-bold text-blue-950">
                      {part.role}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{part.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SimulatorFrame>
    </div>
  );
}

