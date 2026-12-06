"use client";

import { useMemo, useState } from "react";
import { PythonCodeViewer } from "@/components/code/PythonCodeViewer";
import { ArrowRightIcon } from "@/components/icons/LabIcons";
import { SimulatorFrame } from "@/components/labs/SimulatorFrame";

interface Chapter01Step {
  activeLine: number | null;
  lineAnnotation?: string;
  title: string;
  description: string;
  machineStage: "idle" | "ready" | "input" | "process" | "output" | "done";
  xValue: number | null;
  resultValue: number | null;
  answerValue: number | null;
  changedKey: "x" | "result" | "answer" | null;
  outputs: string[];
}

const WITHOUT_FUNCTION_CODE = `print("점수 5 의 2배:", 5 * 2)
print("점수 8 의 2배:", 8 * 2)
print("점수 12 의 2배:", 12 * 2)`;

const WITH_FUNCTION_CODE = `def double(x):
    return x * 2

print("점수 5 의 2배:", double(5))
print("점수 8 의 2배:", double(8))
print("점수 12 의 2배:", double(12))`;

export function Chapter01Lab() {
  const [inputNumber, setInputNumber] = useState(5);
  const [stepIndex, setStepIndex] = useState(0);

  const labCode = useMemo(
    () => `def double(x):
    result = x * 2
    return result

answer = double(${inputNumber})
print(answer)`,
    [inputNumber]
  );

  const steps = useMemo<Chapter01Step[]>(() => {
    const doubled = inputNumber * 2;
    return [
      {
        activeLine: null,
        title: "실행 전 준비 상태",
        description:
          "함수를 실행하기 전 상태입니다. 오른쪽 위 입력값을 바꾼 뒤 '다음 단계'를 눌러 함수 기계가 어떻게 작동하는지 확인해 보세요.",
        machineStage: "idle",
        xValue: null,
        resultValue: null,
        answerValue: null,
        changedKey: null,
        outputs: [],
      },
      {
        activeLine: 1,
        lineAnnotation: "함수 정의",
        title: "1단계: double 함수 기계 준비하기",
        description:
          "입력(x)을 받으면 2배로 만들어 돌려주는 double 함수를 정의합니다. 아직 값을 넣지 않았으므로 계산은 일어나지 않습니다.",
        machineStage: "ready",
        xValue: null,
        resultValue: null,
        answerValue: null,
        changedKey: null,
        outputs: [],
      },
      {
        activeLine: 5,
        lineAnnotation: "함수 호출",
        title: `2단계: 입력값 ${inputNumber}을(를) 함수에 넣기`,
        description: `double(${inputNumber}) 를 호출하여 입력값 ${inputNumber}을(를) 함수의 입력 구멍 x 로 전달합니다.`,
        machineStage: "input",
        xValue: inputNumber,
        resultValue: null,
        answerValue: null,
        changedKey: "x",
        outputs: [],
      },
      {
        activeLine: 2,
        lineAnnotation: "내부 처리",
        title: "3단계: 기계 내부에서 처리 계산하기",
        description: `함수 안의 처리 과정이 실행됩니다. x(${inputNumber}) * 2 를 계산해 ${doubled} 을(를) 만듭니다.`,
        machineStage: "process",
        xValue: inputNumber,
        resultValue: doubled,
        answerValue: null,
        changedKey: "result",
        outputs: [],
      },
      {
        activeLine: 3,
        lineAnnotation: "결과 반환",
        title: "4단계: 계산 결과를 밖으로 내보내기",
        description: `return result 가 계산된 결과 ${doubled} 을(를) 함수를 부른 5번 줄로 돌려보내 answer 에 저장합니다.`,
        machineStage: "output",
        xValue: inputNumber,
        resultValue: doubled,
        answerValue: doubled,
        changedKey: "answer",
        outputs: [],
      },
      {
        activeLine: 6,
        lineAnnotation: "화면 출력",
        title: "5단계: 저장된 결과 출력하기",
        description: `answer 에 담긴 ${doubled} 을(를) 화면에 출력하고 프로그램을 마칩니다.`,
        machineStage: "done",
        xValue: inputNumber,
        resultValue: doubled,
        answerValue: doubled,
        changedKey: null,
        outputs: [String(doubled)],
      },
    ];
  }, [inputNumber]);

  const currentStep = steps[stepIndex] ?? steps[0];

  const handleInputChange = (nextVal: number) => {
    const safeVal = Number.isNaN(nextVal)
      ? 0
      : Math.max(-99, Math.min(99, nextVal));
    setInputNumber(safeVal);
    setStepIndex(0);
  };

  return (
    <div className="space-y-8">
      {/* 함수 미사용 vs 함수 사용 좌우 비교 */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
        <div className="mb-3">
          <h3 className="text-sm font-bold text-blue-950 sm:text-base">
            한눈에 비교하기: 함수 없이 반복하기 vs 함수로 묶기
          </h3>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            같은 계산을 여러 번 해야 할 때, 계산 방법을 함수로 묶어 두면 필요할 때마다
            간단히 재사용할 수 있습니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                함수를 사용하지 않은 코드
              </span>
              <span className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
                계산식을 매번 직접 반복
              </span>
            </div>
            <PythonCodeViewer
              filename="without_function.py"
              code={WITHOUT_FUNCTION_CODE}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-blue-950">
                함수를 사용한 코드
              </span>
              <span className="rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-700">
                한 번 정의하고 재사용
              </span>
            </div>
            <PythonCodeViewer
              filename="with_function.py"
              code={WITH_FUNCTION_CODE}
            />
          </div>
        </div>
      </div>

      {/* 입력-처리-결과 함수 기계 시뮬레이터 */}
      <SimulatorFrame
        title="입력 → 처리 → 결과 함수 기계 실습"
        subtitle="입력값을 바꾸고 단계별 버튼을 눌러 함수 내부의 데이터 흐름을 확인하세요."
        filename="chapter01_machine.py"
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
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <label
                htmlFor="ch01-input"
                className="text-xs font-bold text-blue-950 sm:text-sm"
              >
                함수에 넣을 입력값:
              </label>
              <input
                id="ch01-input"
                type="number"
                min={-99}
                max={99}
                value={inputNumber}
                onChange={(e) => handleInputChange(Number(e.target.value))}
                className="w-24 rounded-lg border border-blue-300 bg-white px-3 py-1.5 font-mono text-sm font-bold text-blue-950 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5">
              {[3, 5, 10, 25].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => handleInputChange(preset)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    inputNumber === preset
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>
        }
      >
        <div className="space-y-5">
          <div>
            <h4 className="text-xs font-bold tracking-wider text-slate-500 uppercase">
              함수 작동 원리 시각화 (입력 - 처리 - 결과)
            </h4>
            <p className="mt-1 text-xs text-slate-600">
              입력된 값이 함수 기계 안에서 처리된 뒤 결과로 나옵니다.
            </p>
          </div>

          {/* 입력 -> 처리 -> 결과 3단계 다이어그램 */}
          <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
            {/* 입력 */}
            <div
              key={`in-${currentStep.xValue}-${stepIndex}`}
              className={`rounded-xl border p-4 text-center transition-colors ${
                currentStep.changedKey === "x"
                  ? "animate-value-change border-blue-500"
                  : currentStep.xValue !== null
                    ? "border-blue-200 bg-blue-50/40"
                    : "border-slate-200 bg-slate-50"
              }`}
            >
              <span className="block text-[11px] font-bold text-blue-700">
                1. 입력 (Input)
              </span>
              <span className="mt-1 block font-mono text-xs text-slate-500">
                매개변수 x
              </span>
              <div className="mt-2 font-mono text-2xl font-bold text-blue-950">
                {currentStep.xValue !== null ? currentStep.xValue : "-"}
              </div>
            </div>

            <div className="flex justify-center text-blue-500">
              <ArrowRightIcon className="h-5 w-5 rotate-90 sm:rotate-0" />
            </div>

            {/* 처리 */}
            <div
              key={`proc-${currentStep.resultValue}-${stepIndex}`}
              className={`rounded-xl border p-4 text-center transition-colors ${
                currentStep.changedKey === "result"
                  ? "animate-value-change border-blue-600"
                  : currentStep.machineStage === "ready" ||
                      currentStep.resultValue !== null
                    ? "border-blue-950 bg-blue-950 text-white"
                    : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              <span
                className={`block text-[11px] font-bold ${
                  currentStep.changedKey === "result"
                    ? "text-blue-700"
                    : currentStep.machineStage === "ready" ||
                        currentStep.resultValue !== null
                      ? "text-blue-200"
                      : "text-slate-500"
                }`}
              >
                2. 처리 (Process)
              </span>
              <span className="mt-1 block font-mono text-xs font-semibold">
                double(x) : x * 2
              </span>
              <div className="mt-2 font-mono text-base font-bold">
                {currentStep.resultValue !== null
                  ? `${currentStep.xValue} * 2 = ${currentStep.resultValue}`
                  : currentStep.machineStage === "ready"
                    ? "호출 대기 중"
                    : "미정의"}
              </div>
            </div>

            <div className="flex justify-center text-blue-500">
              <ArrowRightIcon className="h-5 w-5 rotate-90 sm:rotate-0" />
            </div>

            {/* 결과 */}
            <div
              key={`out-${currentStep.answerValue}-${stepIndex}`}
              className={`rounded-xl border p-4 text-center transition-colors ${
                currentStep.changedKey === "answer"
                  ? "animate-value-change border-blue-500"
                  : currentStep.answerValue !== null
                    ? "border-blue-200 bg-blue-50/40"
                    : "border-slate-200 bg-slate-50"
              }`}
            >
              <span className="block text-[11px] font-bold text-blue-700">
                3. 결과 (Output)
              </span>
              <span className="mt-1 block font-mono text-xs text-slate-500">
                변수 answer
              </span>
              <div className="mt-2 font-mono text-2xl font-bold text-blue-950">
                {currentStep.answerValue !== null ? currentStep.answerValue : "-"}
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
            <span className="font-bold text-blue-950">참고:</span> 위 예제처럼
            입력과 반환값이 모두 있는 함수 외에도, <code className="rounded bg-white px-1 py-0.5 text-blue-900">hello()</code>처럼 입력 없이 정해진 문장만 출력하고 끝나는 함수도 자주 사용됩니다.
          </div>
        </div>
      </SimulatorFrame>
    </div>
  );
}

