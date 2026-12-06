"use client";

import { useMemo, useState } from "react";
import { SimulatorFrame } from "@/components/labs/SimulatorFrame";

interface Chapter04Step {
  activeLine: number | null;
  lineAnnotation?: string;
  title: string;
  description: string;
  ma: number | null;
  mb: number | null;
  isDefined: boolean;
  localActive: boolean;
  localClosed: boolean;
  ka: number | null;
  kb: number | null;
  temp: number | null;
  changedKeys: string[];
  outputs: string[];
}

export function Chapter04Lab() {
  const [initMa, setInitMa] = useState(10);
  const [initMb, setInitMb] = useState(20);
  const [stepIndex, setStepIndex] = useState(0);

  const labCode = useMemo(
    () => `ma = ${initMa}
mb = ${initMb}

def fsw(ka, kb):
    temp = ka
    ka = kb
    kb = temp
    print(ka, kb)

fsw(ma, mb)
print(ma, mb)`,
    [initMa, initMb]
  );

  const steps = useMemo<Chapter04Step[]>(() => {
    const a = initMa;
    const b = initMb;

    return [
      {
        activeLine: null,
        title: "실행 전 상태",
        description:
          "전역 변수 영역(함수 밖)과 지역 변수 영역(함수 안)이 모두 비어 있습니다. '다음 단계'를 눌러 한 줄씩 실행해 보세요.",
        ma: null,
        mb: null,
        isDefined: false,
        localActive: false,
        localClosed: false,
        ka: null,
        kb: null,
        temp: null,
        changedKeys: [],
        outputs: [],
      },
      {
        activeLine: 1,
        lineAnnotation: "전역 변수 생성",
        title: `1단계: 전역 변수 ma = ${a} 생성`,
        description: `함수 밖(전역 영역)에 변수 ma 를 만들고 ${a} 을(를) 저장합니다.`,
        ma: a,
        mb: null,
        isDefined: false,
        localActive: false,
        localClosed: false,
        ka: null,
        kb: null,
        temp: null,
        changedKeys: ["ma"],
        outputs: [],
      },
      {
        activeLine: 2,
        lineAnnotation: "전역 변수 생성",
        title: `2단계: 전역 변수 mb = ${b} 생성`,
        description: `함수 밖(전역 영역)에 변수 mb 를 만들고 ${b} 을(를) 저장합니다.`,
        ma: a,
        mb: b,
        isDefined: false,
        localActive: false,
        localClosed: false,
        ka: null,
        kb: null,
        temp: null,
        changedKeys: ["mb"],
        outputs: [],
      },
      {
        activeLine: 4,
        lineAnnotation: "함수 정의",
        title: "3단계: fsw(ka, kb) 함수 정의",
        description:
          "fsw 함수를 정의합니다. 이 시점에는 함수 안의 5~8번 줄이 실행되지 않으므로 지역 변수도 아직 만들어지지 않습니다.",
        ma: a,
        mb: b,
        isDefined: true,
        localActive: false,
        localClosed: false,
        ka: null,
        kb: null,
        temp: null,
        changedKeys: [],
        outputs: [],
      },
      {
        activeLine: 10,
        lineAnnotation: "함수 호출",
        title: "4단계: fsw(ma, mb) 호출 → 지역 변수 영역 생성",
        description: `함수가 호출되면서 함수 안(지역 영역)이 새로 열립니다. 전역 ma(${a}) 의 값이 지역 ka 에, 전역 mb(${b}) 의 값이 지역 kb 에 전달됩니다.`,
        ma: a,
        mb: b,
        isDefined: true,
        localActive: true,
        localClosed: false,
        ka: a,
        kb: b,
        temp: null,
        changedKeys: ["ka", "kb"],
        outputs: [],
      },
      {
        activeLine: 5,
        lineAnnotation: "지역 변수 생성",
        title: `5단계: temp = ka (temp 에 ${a} 보관)`,
        description: `교환을 위해 ka 값(${a})을 지역 변수 temp 에 잠시 옮겨 둡니다. 전역 변수 ma, mb 는 전혀 바뀌지 않습니다.`,
        ma: a,
        mb: b,
        isDefined: true,
        localActive: true,
        localClosed: false,
        ka: a,
        kb: b,
        temp: a,
        changedKeys: ["temp"],
        outputs: [],
      },
      {
        activeLine: 6,
        lineAnnotation: "지역 변수 변경",
        title: `6단계: ka = kb (ka 를 ${b} 로 변경)`,
        description: `지역 변수 ka 의 값을 kb(${b}) 로 덮어씁니다. 함수 안의 ka 만 바뀌며, 밖의 ma(${a}) 는 그대로입니다.`,
        ma: a,
        mb: b,
        isDefined: true,
        localActive: true,
        localClosed: false,
        ka: b,
        kb: b,
        temp: a,
        changedKeys: ["ka"],
        outputs: [],
      },
      {
        activeLine: 7,
        lineAnnotation: "지역 변수 변경",
        title: `7단계: kb = temp (kb 를 ${a} 로 변경)`,
        description: `temp 에 보관해 두었던 ${a} 을(를) kb 에 저장합니다. 이제 함수 안에서는 ka=${b}, kb=${a} 로 서로 교환되었습니다.`,
        ma: a,
        mb: b,
        isDefined: true,
        localActive: true,
        localClosed: false,
        ka: b,
        kb: a,
        temp: a,
        changedKeys: ["kb"],
        outputs: [],
      },
      {
        activeLine: 8,
        lineAnnotation: "함수 내부 출력",
        title: `8단계: 함수 안 print(ka, kb) → "${b} ${a}" 출력`,
        description: `함수 안의 지역 변수 ka(${b}) 와 kb(${a}) 를 출력합니다. 교환이 완료된 결과인 "${b} ${a}" 가 화면에 표시됩니다.`,
        ma: a,
        mb: b,
        isDefined: true,
        localActive: true,
        localClosed: false,
        ka: b,
        kb: a,
        temp: a,
        changedKeys: [],
        outputs: [`${b} ${a}`],
      },
      {
        activeLine: 10,
        lineAnnotation: "함수 종료",
        title: "9단계: fsw 함수 종료 → 지역 변수 소멸",
        description:
          "함수가 끝나면 함수 안 지역 영역에 있던 ka, kb, temp 는 모두 사라집니다. 함수 밖에서는 ka, kb, temp 에 직접 접근할 수 없습니다.",
        ma: a,
        mb: b,
        isDefined: true,
        localActive: false,
        localClosed: true,
        ka: null,
        kb: null,
        temp: null,
        changedKeys: [],
        outputs: [`${b} ${a}`],
      },
      {
        activeLine: 11,
        lineAnnotation: "함수 외부 출력",
        title: `10단계: 함수 밖 print(ma, mb) → "${a} ${b}" 출력`,
        description: `전역 변수 ma(${a}) 와 mb(${b}) 는 함수 안의 작업과 분리되어 있었기 때문에 처음 값 그대로 "${a} ${b}" 가 출력됩니다.`,
        ma: a,
        mb: b,
        isDefined: true,
        localActive: false,
        localClosed: true,
        ka: null,
        kb: null,
        temp: null,
        changedKeys: ["ma", "mb"],
        outputs: [`${b} ${a}`, `${a} ${b}`],
      },
    ];
  }, [initMa, initMb]);

  const currentStep = steps[stepIndex] ?? steps[0];

  const handleChangeMa = (val: number) => {
    setInitMa(Number.isNaN(val) ? 0 : Math.max(-999, Math.min(999, val)));
    setStepIndex(0);
  };

  const handleChangeMb = (val: number) => {
    setInitMb(Number.isNaN(val) ? 0 : Math.max(-999, Math.min(999, val)));
    setStepIndex(0);
  };

  return (
    <SimulatorFrame
      title="전역 변수 vs 지역 변수 분리 시뮬레이터"
      subtitle="변수 교환 함수 fsw(ka, kb) 실행 중 함수 밖(전역)과 함수 안(지역)의 변수가 어떻게 움직이는지 확인하세요."
      filename="chapter04_swap_scope.py"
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
              htmlFor="ch04-ma"
              className="font-mono text-xs font-bold text-blue-950 sm:text-sm"
            >
              초기 ma =
            </label>
            <input
              id="ch04-ma"
              type="number"
              min={-999}
              max={999}
              value={initMa}
              onChange={(e) => handleChangeMa(Number(e.target.value))}
              className="w-24 rounded-lg border border-blue-300 bg-white px-3 py-1.5 font-mono text-sm font-bold text-blue-950 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="ch04-mb"
              className="font-mono text-xs font-bold text-blue-950 sm:text-sm"
            >
              초기 mb =
            </label>
            <input
              id="ch04-mb"
              type="number"
              min={-999}
              max={999}
              value={initMb}
              onChange={(e) => handleChangeMb(Number(e.target.value))}
              className="w-24 rounded-lg border border-blue-300 bg-white px-3 py-1.5 font-mono text-sm font-bold text-blue-950 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <span className="text-xs text-slate-600">
            초기값을 바꾸면 0단계부터 새 값으로 실행됩니다.
          </span>
        </div>
      }
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* 함수 밖 전역 변수 영역 */}
          <div className="rounded-xl border-2 border-slate-300 bg-slate-50/70 p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-900">
                함수 밖: 전역 변수 영역
              </span>
              <span className="rounded bg-slate-200 px-2 py-0.5 text-[10px] font-bold text-slate-700">
                Global
              </span>
            </div>

            <div className="space-y-2.5">
              <div
                key={`ma-${currentStep.ma}-${stepIndex}`}
                className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
                  currentStep.changedKeys.includes("ma")
                    ? "animate-value-change border-blue-500"
                    : "border-slate-200 bg-white"
                }`}
              >
                <span className="font-mono text-sm font-bold text-blue-950">
                  ma
                </span>
                <span className="font-mono text-lg font-bold text-blue-700">
                  {currentStep.ma !== null ? currentStep.ma : "-"}
                </span>
              </div>

              <div
                key={`mb-${currentStep.mb}-${stepIndex}`}
                className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
                  currentStep.changedKeys.includes("mb")
                    ? "animate-value-change border-blue-500"
                    : "border-slate-200 bg-white"
                }`}
              >
                <span className="font-mono text-sm font-bold text-blue-950">
                  mb
                </span>
                <span className="font-mono text-lg font-bold text-blue-700">
                  {currentStep.mb !== null ? currentStep.mb : "-"}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-dashed border-slate-300 bg-white/70 px-3.5 py-2 text-xs">
                <span className="font-mono font-semibold text-slate-700">
                  fsw(ka, kb)
                </span>
                <span
                  className={`font-semibold ${
                    currentStep.isDefined ? "text-blue-700" : "text-slate-400"
                  }`}
                >
                  {currentStep.isDefined ? "정의됨" : "미정의"}
                </span>
              </div>
            </div>
          </div>

          {/* 함수 안 지역 변수 영역 */}
          <div
            className={`rounded-xl border-2 p-4 transition-colors ${
              currentStep.localActive
                ? "border-blue-600 bg-blue-50/40"
                : "border-dashed border-slate-300 bg-slate-50/40"
            }`}
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-bold text-blue-950">
                함수 안: 지역 변수 영역
              </span>
              <span
                className={`rounded px-2 py-0.5 text-[10px] font-bold ${
                  currentStep.localActive
                    ? "bg-blue-600 text-white"
                    : currentStep.localClosed
                      ? "bg-slate-700 text-white"
                      : "bg-slate-200 text-slate-600"
                }`}
              >
                {currentStep.localActive
                  ? "Local (실행 중)"
                  : currentStep.localClosed
                    ? "종료·소멸됨"
                    : "호출 대기"}
              </span>
            </div>

            {currentStep.localActive ? (
              <div className="space-y-2.5">
                {[
                  { name: "ka", val: currentStep.ka },
                  { name: "kb", val: currentStep.kb },
                  { name: "temp", val: currentStep.temp },
                ].map((item) => (
                  <div
                    key={`${item.name}-${item.val}-${stepIndex}`}
                    className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 ${
                      currentStep.changedKeys.includes(item.name)
                        ? "animate-value-change border-blue-500"
                        : "border-blue-100 bg-white"
                    }`}
                  >
                    <span className="font-mono text-sm font-bold text-blue-950">
                      {item.name}
                    </span>
                    <span className="font-mono text-lg font-bold text-blue-700">
                      {item.val !== null ? item.val : "-"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[156px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-white/80 p-4 text-center">
                <p className="text-xs font-bold text-slate-700">
                  {currentStep.localClosed
                    ? "함수가 종료되어 지역 변수가 사라졌습니다"
                    : "함수가 호출되기 전입니다"}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
                  {currentStep.localClosed
                    ? "ka, kb, temp 는 함수가 끝남과 동시에 사라지므로, 함수 밖에서는 print(ka) 처럼 직접 접근할 수 없습니다."
                    : "fsw(ma, mb) 가 호출되면 이 공간에 지역 변수 ka, kb, temp 가 생성됩니다."}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* 왜 출력 결과가 다를까? */}
        <div className="rounded-lg border-l-4 border-blue-600 bg-blue-50/70 px-4 py-3 text-xs leading-relaxed text-slate-700">
          <p className="font-bold text-blue-950">
            왜 함수 안 출력({initMb} {initMa})과 밖 출력({initMa} {initMb})이
            다를까요?
          </p>
          <p className="mt-1">
            함수 안의 <code className="font-mono font-semibold text-blue-900">ka, kb</code>는
            함수 밖의 <code className="font-mono font-semibold text-blue-900">ma, mb</code>로부터
            <strong>값만 전달받아 새로 만든 지역 변수</strong>이기 때문입니다.
            따라서 함수 안에서 <code className="font-mono font-semibold text-blue-900">ka</code>와{" "}
            <code className="font-mono font-semibold text-blue-900">kb</code>를 서로 바꾸더라도
            함수 밖의 <code className="font-mono font-semibold text-blue-900">ma, mb</code>에는
            아무런 변화가 생기지 않습니다.
          </p>
        </div>
      </div>
    </SimulatorFrame>
  );
}

