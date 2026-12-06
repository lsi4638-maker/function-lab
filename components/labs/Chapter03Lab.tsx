"use client";

import { useMemo, useState } from "react";
import { ArrowRightIcon } from "@/components/icons/LabIcons";
import { SimulatorFrame } from "@/components/labs/SimulatorFrame";

interface Chapter03Step {
  activeLine: number | null;
  lineAnnotation?: string;
  title: string;
  description: string;
  maVal: number | null;
  mbVal: number | null;
  kaVal: number | null;
  kbVal: number | null;
  showArrows: boolean;
  changedVar: "ma" | "mb" | "params" | "sum" | null;
  outputs: string[];
}

export function Chapter03Lab() {
  const [maInput, setMaInput] = useState(10);
  const [mbInput, setMbInput] = useState(20);
  const [stepIndex, setStepIndex] = useState(0);

  const labCode = useMemo(
    () => `ma = ${maInput}
mb = ${mbInput}

def add(ka, kb):
    print(ka + kb)

add(ma, mb)`,
    [maInput, mbInput]
  );

  const steps = useMemo<Chapter03Step[]>(() => {
    const sum = maInput + mbInput;
    return [
      {
        activeLine: null,
        title: "실행 전 상태",
        description:
          "위 입력칸에서 ma와 mb 값을 자유롭게 바꾼 뒤 '다음 단계'를 눌러 인수가 매개변수로 전달되는 과정을 확인해 보세요.",
        maVal: null,
        mbVal: null,
        kaVal: null,
        kbVal: null,
        showArrows: false,
        changedVar: null,
        outputs: [],
      },
      {
        activeLine: 1,
        lineAnnotation: "변수 저장",
        title: `1단계: 외부 변수 ma 에 ${maInput} 저장`,
        description: `함수 바깥의 변수 ma 에 값 ${maInput} 을(를) 저장합니다.`,
        maVal: maInput,
        mbVal: null,
        kaVal: null,
        kbVal: null,
        showArrows: false,
        changedVar: "ma",
        outputs: [],
      },
      {
        activeLine: 2,
        lineAnnotation: "변수 저장",
        title: `2단계: 외부 변수 mb 에 ${mbInput} 저장`,
        description: `함수 바깥의 변수 mb 에 값 ${mbInput} 을(를) 저장합니다.`,
        maVal: maInput,
        mbVal: mbInput,
        kaVal: null,
        kbVal: null,
        showArrows: false,
        changedVar: "mb",
        outputs: [],
      },
      {
        activeLine: 4,
        lineAnnotation: "함수 정의",
        title: "3단계: add(ka, kb) 함수 정의",
        description:
          "두 개의 매개변수 ka, kb 를 받을 준비가 된 add 함수를 정의합니다. 아직 호출 전이므로 ka, kb 에는 값이 없습니다.",
        maVal: maInput,
        mbVal: mbInput,
        kaVal: null,
        kbVal: null,
        showArrows: false,
        changedVar: null,
        outputs: [],
      },
      {
        activeLine: 7,
        lineAnnotation: "위치 인수 전달",
        title: "4단계: add(ma, mb) 호출 → 위치 순서대로 값 전달",
        description: `첫 번째 인수 ma(${maInput}) 의 값이 첫 번째 매개변수 ka 로, 두 번째 인수 mb(${mbInput}) 의 값이 두 번째 매개변수 kb 로 순서대로 전달됩니다.`,
        maVal: maInput,
        mbVal: mbInput,
        kaVal: maInput,
        kbVal: mbInput,
        showArrows: true,
        changedVar: "params",
        outputs: [],
      },
      {
        activeLine: 5,
        lineAnnotation: "합계 출력",
        title: "5단계: 매개변수 ka + kb 계산 및 출력",
        description: `함수 안에서 ka(${maInput}) + kb(${mbInput}) 를 계산하여 ${sum} 을(를) 화면에 출력합니다.`,
        maVal: maInput,
        mbVal: mbInput,
        kaVal: maInput,
        kbVal: mbInput,
        showArrows: true,
        changedVar: "sum",
        outputs: [String(sum)],
      },
    ];
  }, [maInput, mbInput]);

  const currentStep = steps[stepIndex] ?? steps[0];

  const handleChangeMa = (val: number) => {
    setMaInput(Number.isNaN(val) ? 0 : Math.max(-999, Math.min(999, val)));
    setStepIndex(0);
  };

  const handleChangeMb = (val: number) => {
    setMbInput(Number.isNaN(val) ? 0 : Math.max(-999, Math.min(999, val)));
    setStepIndex(0);
  };

  return (
    <SimulatorFrame
      title="인수 → 매개변수 값 전달 시뮬레이터"
      subtitle="ma, mb 값을 변경하고 위치에 따라 순서대로 ka, kb로 전달되는 흐름을 확인하세요."
      filename="chapter03_params.py"
      code={labCode}
      activeLine={currentStep.activeLine}
      lineAnnotation={currentStep.lineAnnotation}
      stepIndex={stepIndex}
      totalSteps={steps.length}
      stepTitle={currentStep.title}
      stepDescription={currentStep.description}
      outputs={currentStep.outputs}
      onPrev={() => setStepIndex((prev) => Math.max(0, prev - 1))}
      onNext={() =>
        setStepIndex((prev) => Math.min(steps.length - 1, prev + 1))
      }
      onReset={() => setStepIndex(0)}
      topControls={
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <label
              htmlFor="ch03-ma"
              className="font-mono text-xs font-bold text-blue-950 sm:text-sm"
            >
              ma =
            </label>
            <input
              id="ch03-ma"
              type="number"
              min={-999}
              max={999}
              value={maInput}
              onChange={(e) => handleChangeMa(Number(e.target.value))}
              className="w-24 rounded-lg border border-blue-300 bg-white px-3 py-1.5 font-mono text-sm font-bold text-blue-950 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="ch03-mb"
              className="font-mono text-xs font-bold text-blue-950 sm:text-sm"
            >
              mb =
            </label>
            <input
              id="ch03-mb"
              type="number"
              min={-999}
              max={999}
              value={mbInput}
              onChange={(e) => handleChangeMb(Number(e.target.value))}
              className="w-24 rounded-lg border border-blue-300 bg-white px-3 py-1.5 font-mono text-sm font-bold text-blue-950 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <span className="text-xs text-slate-600">
            값을 바꾸면 처음 단계부터 새 값으로 시뮬레이션됩니다.
          </span>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1fr]">
          {/* 인수 영역 */}
          <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                인수 (함수 호출 시 전달)
              </span>
              <span className="font-mono text-[11px] text-slate-500">
                add(ma, mb)
              </span>
            </div>

            <div
              key={`ma-${currentStep.maVal}-${stepIndex}`}
              className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
                currentStep.changedVar === "ma"
                  ? "animate-value-change border-blue-500"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <span className="font-mono text-sm font-bold text-blue-950">
                  ma
                </span>
                <span className="ml-2 text-[11px] text-slate-500">1번째 인수</span>
              </div>
              <span className="font-mono text-lg font-bold text-blue-700">
                {currentStep.maVal !== null ? currentStep.maVal : "-"}
              </span>
            </div>

            <div
              key={`mb-${currentStep.mbVal}-${stepIndex}`}
              className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
                currentStep.changedVar === "mb"
                  ? "animate-value-change border-blue-500"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div>
                <span className="font-mono text-sm font-bold text-blue-950">
                  mb
                </span>
                <span className="ml-2 text-[11px] text-slate-500">2번째 인수</span>
              </div>
              <span className="font-mono text-lg font-bold text-blue-700">
                {currentStep.mbVal !== null ? currentStep.mbVal : "-"}
              </span>
            </div>
          </div>

          {/* 화살표 연결 */}
          <div className="flex flex-row items-center justify-center gap-4 py-1 sm:flex-col sm:gap-5">
            <div
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                currentStep.showArrows
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-slate-100 text-slate-400"
              }`}
            >
              <span>1번째</span>
              <ArrowRightIcon className="h-3.5 w-3.5 rotate-90 sm:rotate-0" />
            </div>

            <div
              className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-bold transition-colors ${
                currentStep.showArrows
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-slate-200 bg-slate-100 text-slate-400"
              }`}
            >
              <span>2번째</span>
              <ArrowRightIcon className="h-3.5 w-3.5 rotate-90 sm:rotate-0" />
            </div>
          </div>

          {/* 매개변수 영역 */}
          <div className="space-y-2.5 rounded-xl border border-blue-200 bg-blue-50/40 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-950">
                매개변수 (함수 내부 수신)
              </span>
              <span className="font-mono text-[11px] text-blue-700">
                def add(ka, kb)
              </span>
            </div>

            <div
              key={`ka-${currentStep.kaVal}-${stepIndex}`}
              className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
                currentStep.changedVar === "params"
                  ? "animate-value-change border-blue-500"
                  : "border-blue-100 bg-white"
              }`}
            >
              <div>
                <span className="font-mono text-sm font-bold text-blue-950">
                  ka
                </span>
                <span className="ml-2 text-[11px] text-slate-500">
                  1번째 매개변수
                </span>
              </div>
              <span className="font-mono text-lg font-bold text-blue-700">
                {currentStep.kaVal !== null ? currentStep.kaVal : "-"}
              </span>
            </div>

            <div
              key={`kb-${currentStep.kbVal}-${stepIndex}`}
              className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
                currentStep.changedVar === "params"
                  ? "animate-value-change border-blue-500"
                  : "border-blue-100 bg-white"
              }`}
            >
              <div>
                <span className="font-mono text-sm font-bold text-blue-950">
                  kb
                </span>
                <span className="ml-2 text-[11px] text-slate-500">
                  2번째 매개변수
                </span>
              </div>
              <span className="font-mono text-lg font-bold text-blue-700">
                {currentStep.kbVal !== null ? currentStep.kbVal : "-"}
              </span>
            </div>
          </div>
        </div>

        {/* 핵심 포인트 강조 */}
        <div className="rounded-lg border-l-4 border-blue-600 bg-blue-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700">
          <p className="font-bold text-blue-950">위치 인수의 핵심 규칙</p>
          <p className="mt-1">
            외부 변수 이름(<code className="font-mono font-semibold text-blue-900">ma, mb</code>)과
            함수 매개변수 이름(<code className="font-mono font-semibold text-blue-900">ka, kb</code>)이
            똑같을 필요는 없습니다. 적힌 <strong>순서(위치)</strong>대로 값이 짝지어 전달됩니다.
          </p>
        </div>
      </div>
    </SimulatorFrame>
  );
}

