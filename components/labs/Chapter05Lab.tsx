"use client";

import { useMemo, useState } from "react";
import { ArrowRightIcon } from "@/components/icons/LabIcons";
import { SimulatorFrame } from "@/components/labs/SimulatorFrame";

type LabMode = "return" | "print";

interface Chapter05Step {
  activeLine: number | null;
  lineAnnotation?: string;
  title: string;
  description: string;
  aVal: number | null;
  bVal: number | null;
  returnedVal: string | null;
  resultVar: string | null;
  showReturnArrow: boolean;
  changedPart: "params" | "return" | "result" | null;
  outputs: string[];
}

export function Chapter05Lab() {
  const [mode, setMode] = useState<LabMode>("return");
  const [numA, setNumA] = useState(10);
  const [numB, setNumB] = useState(20);
  const [stepIndex, setStepIndex] = useState(0);

  const labCode = useMemo(() => {
    if (mode === "return") {
      return `def add(a, b):
    return a + b

result = add(${numA}, ${numB})
print(result)`;
    }
    return `def add(a, b):
    print(a + b)

result = add(${numA}, ${numB})
print(result)`;
  }, [mode, numA, numB]);

  const steps = useMemo<Chapter05Step[]>(() => {
    const sum = String(numA + numB);

    if (mode === "return") {
      return [
        {
          activeLine: null,
          title: "실행 전 상태 (return 사용)",
          description:
            "return을 사용해 계산 결과를 호출한 곳으로 돌려주는 흐름을 확인합니다. '다음 단계'를 눌러 진행해 보세요.",
          aVal: null,
          bVal: null,
          returnedVal: null,
          resultVar: null,
          showReturnArrow: false,
          changedPart: null,
          outputs: [],
        },
        {
          activeLine: 1,
          lineAnnotation: "함수 정의",
          title: "1단계: add(a, b) 함수 정의",
          description:
            "두 값 a, b를 받아 더한 결과를 return 으로 돌려주는 add 함수를 정의합니다.",
          aVal: null,
          bVal: null,
          returnedVal: null,
          resultVar: null,
          showReturnArrow: false,
          changedPart: null,
          outputs: [],
        },
        {
          activeLine: 4,
          lineAnnotation: "함수 호출",
          title: `2단계: add(${numA}, ${numB}) 호출`,
          description: `4번 줄 오른쪽의 add(${numA}, ${numB}) 가 먼저 실행됩니다. 인수 ${numA}, ${numB} 이(가) 매개변수 a, b 로 전달됩니다.`,
          aVal: numA,
          bVal: numB,
          returnedVal: null,
          resultVar: null,
          showReturnArrow: false,
          changedPart: "params",
          outputs: [],
        },
        {
          activeLine: 2,
          lineAnnotation: "값 반환",
          title: `3단계: return a + b → ${sum} 반환`,
          description: `a + b 를 계산한 값 ${sum} 을(를) 화면에 출력하는 대신, 함수를 호출했던 4번 줄 자리로 돌려줍니다.`,
          aVal: numA,
          bVal: numB,
          returnedVal: sum,
          resultVar: null,
          showReturnArrow: true,
          changedPart: "return",
          outputs: [],
        },
        {
          activeLine: 4,
          lineAnnotation: "변수 저장",
          title: `4단계: 반환값 ${sum} 을(를) 외부 변수 result 에 저장`,
          description: `add(${numA}, ${numB}) 자리가 반환된 값 ${sum} 으로 바뀌고, 그 값이 바깥 변수 result 에 저장됩니다.`,
          aVal: null,
          bVal: null,
          returnedVal: sum,
          resultVar: sum,
          showReturnArrow: true,
          changedPart: "result",
          outputs: [],
        },
        {
          activeLine: 5,
          lineAnnotation: "화면 출력",
          title: `5단계: print(result) → ${sum} 출력`,
          description: `result 에 저장된 값 ${sum} 을(를) 화면에 출력합니다. 반환값을 저장해 두었기 때문에 이후 다른 계산에도 계속 쓸 수 있습니다.`,
          aVal: null,
          bVal: null,
          returnedVal: sum,
          resultVar: sum,
          showReturnArrow: false,
          changedPart: null,
          outputs: [sum],
        },
      ];
    }

    return [
      {
        activeLine: null,
        title: "실행 전 상태 (print만 사용 비교)",
        description:
          "return 없이 print만 썼을 때 변수 result에 어떤 값이 들어가는지 비교해 봅니다.",
        aVal: null,
        bVal: null,
        returnedVal: null,
        resultVar: null,
        showReturnArrow: false,
        changedPart: null,
        outputs: [],
      },
      {
        activeLine: 1,
        lineAnnotation: "함수 정의",
        title: "1단계: add(a, b) 함수 정의",
        description:
          "이 버전의 add 함수는 return 문 없이 print(a + b) 만 실행하도록 작성되었습니다.",
        aVal: null,
        bVal: null,
        returnedVal: null,
        resultVar: null,
        showReturnArrow: false,
        changedPart: null,
        outputs: [],
      },
      {
        activeLine: 4,
        lineAnnotation: "함수 호출",
        title: `2단계: add(${numA}, ${numB}) 호출`,
        description: `인수 ${numA}, ${numB} 이(가) 매개변수 a, b 에 전달되어 함수 안으로 이동합니다.`,
        aVal: numA,
        bVal: numB,
        returnedVal: null,
        resultVar: null,
        showReturnArrow: false,
        changedPart: "params",
        outputs: [],
      },
      {
        activeLine: 2,
        lineAnnotation: "화면 출력만 수행",
        title: `3단계: print(a + b) → 화면에 ${sum} 출력`,
        description: `화면에는 ${sum} 이 출력되지만, 호출한 곳으로 돌려주는 return 값이 없으므로 함수는 자동으로 None(값 없음)을 반환하며 종료됩니다.`,
        aVal: numA,
        bVal: numB,
        returnedVal: "None",
        resultVar: null,
        showReturnArrow: true,
        changedPart: "return",
        outputs: [sum],
      },
      {
        activeLine: 4,
        lineAnnotation: "None 저장",
        title: "4단계: 반환값이 없어 result 에 None 저장",
        description:
          "return으로 돌려준 값이 없기 때문에 외부 변수 result 에는 값이 비어 있다는 뜻의 None 이 저장됩니다.",
        aVal: null,
        bVal: null,
        returnedVal: "None",
        resultVar: "None",
        showReturnArrow: true,
        changedPart: "result",
        outputs: [sum],
      },
      {
        activeLine: 5,
        lineAnnotation: "None 출력",
        title: "5단계: print(result) → None 출력",
        description:
          "result 를 출력해 보면 계산 결과가 아닌 None 이 출력됩니다. 이것이 print와 return의 결정적 차이입니다.",
        aVal: null,
        bVal: null,
        returnedVal: "None",
        resultVar: "None",
        showReturnArrow: false,
        changedPart: null,
        outputs: [sum, "None"],
      },
    ];
  }, [mode, numA, numB]);

  const currentStep = steps[stepIndex] ?? steps[0];

  const handleModeChange = (nextMode: LabMode) => {
    setMode(nextMode);
    setStepIndex(0);
  };

  const handleChangeA = (val: number) => {
    setNumA(Number.isNaN(val) ? 0 : Math.max(-999, Math.min(999, val)));
    setStepIndex(0);
  };

  const handleChangeB = (val: number) => {
    setNumB(Number.isNaN(val) ? 0 : Math.max(-999, Math.min(999, val)));
    setStepIndex(0);
  };

  return (
    <SimulatorFrame
      title="print vs return 반환값 흐름 시뮬레이터"
      subtitle="모드를 전환하며 return으로 외부 변수 result에 값이 전달되는 모습을 확인하세요."
      filename={mode === "return" ? "chapter05_return.py" : "chapter05_print_only.py"}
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
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="inline-flex rounded-lg border border-blue-200 bg-white p-1">
            <button
              type="button"
              onClick={() => handleModeChange("return")}
              className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                mode === "return"
                  ? "bg-blue-950 text-white"
                  : "text-slate-600 hover:text-blue-950"
              }`}
            >
              return 사용 (값 돌려주기)
            </button>
            <button
              type="button"
              onClick={() => handleModeChange("print")}
              className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors ${
                mode === "print"
                  ? "bg-blue-950 text-white"
                  : "text-slate-600 hover:text-blue-950"
              }`}
            >
              print만 사용 (비교)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1.5">
              <label htmlFor="ch05-a" className="font-mono text-xs font-bold text-blue-950">
                a =
              </label>
              <input
                id="ch05-a"
                type="number"
                min={-999}
                max={999}
                value={numA}
                onChange={(e) => handleChangeA(Number(e.target.value))}
                className="w-20 rounded-md border border-blue-300 bg-white px-2.5 py-1 font-mono text-xs font-bold text-blue-950 focus:border-blue-600 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5">
              <label htmlFor="ch05-b" className="font-mono text-xs font-bold text-blue-950">
                b =
              </label>
              <input
                id="ch05-b"
                type="number"
                min={-999}
                max={999}
                value={numB}
                onChange={(e) => handleChangeB(Number(e.target.value))}
                className="w-20 rounded-md border border-blue-300 bg-white px-2.5 py-1 font-mono text-xs font-bold text-blue-950 focus:border-blue-600 focus:outline-none"
              />
            </div>
          </div>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-[1.15fr_auto_1fr]">
          {/* 함수 내부 계산 */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4">
            <span className="text-xs font-bold text-blue-950">
              add(a, b) 함수 내부
            </span>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <div
                key={`a-${currentStep.aVal}-${stepIndex}`}
                className={`rounded-lg border px-3 py-2 text-center ${
                  currentStep.changedPart === "params"
                    ? "animate-value-change border-blue-500"
                    : "border-blue-100 bg-white"
                }`}
              >
                <span className="block font-mono text-[11px] text-slate-500">
                  a
                </span>
                <span className="font-mono text-base font-bold text-blue-950">
                  {currentStep.aVal !== null ? currentStep.aVal : "-"}
                </span>
              </div>
              <div
                key={`b-${currentStep.bVal}-${stepIndex}`}
                className={`rounded-lg border px-3 py-2 text-center ${
                  currentStep.changedPart === "params"
                    ? "animate-value-change border-blue-500"
                    : "border-blue-100 bg-white"
                }`}
              >
                <span className="block font-mono text-[11px] text-slate-500">
                  b
                </span>
                <span className="font-mono text-base font-bold text-blue-950">
                  {currentStep.bVal !== null ? currentStep.bVal : "-"}
                </span>
              </div>
            </div>

            <div
              key={`ret-${currentStep.returnedVal}-${stepIndex}`}
              className={`mt-3 rounded-lg border px-3 py-2.5 text-center ${
                currentStep.changedPart === "return"
                  ? "animate-value-change border-blue-600"
                  : "border-slate-200 bg-white"
              }`}
            >
              <span className="block text-[11px] font-semibold text-slate-500">
                {mode === "return" ? "return 으로 돌려주는 값" : "반환값 (return 없음)"}
              </span>
              <span
                className={`mt-0.5 block font-mono text-base font-bold ${
                  currentStep.returnedVal === "None"
                    ? "text-slate-500"
                    : "text-blue-700"
                }`}
              >
                {currentStep.returnedVal ?? "-"}
              </span>
            </div>
          </div>

          {/* 반환 화살표 */}
          <div className="flex flex-col items-center justify-center gap-1.5 py-1">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition-colors ${
                currentStep.showReturnArrow
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {mode === "return" ? "값 반환" : "None 반환"}
            </span>
            <ArrowRightIcon
              className={`h-5 w-5 rotate-90 transition-transform sm:rotate-0 ${
                currentStep.showReturnArrow
                  ? "translate-x-0.5 text-blue-600"
                  : "text-slate-300"
              }`}
            />
          </div>

          {/* 외부 변수 result */}
          <div className="rounded-xl border border-slate-300 bg-slate-50/70 p-4">
            <span className="text-xs font-bold text-slate-900">
              함수 밖 호출 위치
            </span>
            <p className="mt-1 font-mono text-[11px] text-slate-500">
              result = add({numA}, {numB})
            </p>

            <div
              key={`res-${currentStep.resultVar}-${stepIndex}`}
              className={`mt-3 rounded-lg border p-4 text-center ${
                currentStep.changedPart === "result"
                  ? "animate-value-change border-blue-600"
                  : "border-slate-200 bg-white"
              }`}
            >
              <span className="block font-mono text-xs font-bold text-slate-500">
                외부 변수 result
              </span>
              <span
                className={`mt-1 block font-mono text-2xl font-bold ${
                  currentStep.resultVar === "None"
                    ? "text-slate-500"
                    : "text-blue-950"
                }`}
              >
                {currentStep.resultVar ?? "-"}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-lg border-l-4 border-blue-600 bg-blue-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700">
          <p className="font-bold text-blue-950">핵심 비교</p>
          <p className="mt-1">
            {mode === "return"
              ? "return 은 계산 결과를 호출한 자리로 넘겨주므로, 외부 변수 result 에 숫자 결과가 안전하게 저장됩니다."
              : "print 는 화면에 글자를 보여 줄 뿐 값을 돌려주지 않습니다. 따라서 result 에는 '값이 없다'는 뜻의 None 이 들어갑니다."}
          </p>
        </div>
      </div>
    </SimulatorFrame>
  );
}

