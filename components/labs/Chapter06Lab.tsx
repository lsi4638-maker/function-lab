"use client";

import { useState } from "react";
import { SimulatorFrame } from "@/components/labs/SimulatorFrame";

type CaseKey = "case1" | "case2" | "case3";

interface VariableRef {
  name: string;
  scope: "global" | "local";
  targetId: string | null;
  changed?: boolean;
}

interface MemoryObject {
  id: string;
  typeLabel: string;
  mutability: "불변" | "가변";
  valueText: string;
  changed?: boolean;
}

interface Chapter06Step {
  activeLine: number | null;
  lineAnnotation?: string;
  title: string;
  description: string;
  variables: VariableRef[];
  objects: MemoryObject[];
  outputs: string[];
}

interface CaseDefinition {
  key: CaseKey;
  tabLabel: string;
  badgeText: string;
  filename: string;
  code: string;
  summary: string;
  steps: Chapter06Step[];
}

const CASES: Record<CaseKey, CaseDefinition> = {
  case1: {
    key: "case1",
    tabLabel: "사례 1. 리스트 원소 전달",
    badgeText: "원본 변경 안 됨",
    filename: "chapter06_case1_element.py",
    code: `la = [30, 40]

def fsw(ka, kb):
    temp = ka
    ka = kb
    kb = temp

fsw(la[0], la[1])
print(la)`,
    summary:
      "리스트 자체가 아니라 원소 값(30, 40)을 전달하면, 함수 안에서 변수 재할당만 일어나 원본 리스트 la는 바뀌지 않습니다.",
    steps: [
      {
        activeLine: null,
        title: "실행 전 상태",
        description:
          "변수 이름표 영역과 실제 데이터가 들어 있는 객체 영역을 분리해 살펴봅니다. '다음 단계'를 눌러 진행하세요.",
        variables: [],
        objects: [],
        outputs: [],
      },
      {
        activeLine: 1,
        lineAnnotation: "리스트 객체 생성",
        title: "1단계: la 가 리스트 객체 [30, 40] 을 가리킴",
        description:
          "전역 변수 la 가 메모리 속 가변 리스트 객체 [30, 40] 을 가리킵니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list", changed: true }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",
            mutability: "가변",
            valueText: "[30, 40]",
            changed: true,
          },
        ],
        outputs: [],
      },
      {
        activeLine: 3,
        lineAnnotation: "함수 정의",
        title: "2단계: fsw(ka, kb) 함수 정의",
        description: "두 값을 받는 fsw 함수를 정의합니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list" }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",
            mutability: "가변",
            valueText: "[30, 40]",
          },
        ],
        outputs: [],
      },
      {
        activeLine: 8,
        lineAnnotation: "원소 값 전달",
        title: "3단계: fsw(la[0], la[1]) 호출 → 숫자 객체 30, 40 연결",
        description:
          "리스트 전체가 아니라 la[0](30) 과 la[1](40) 원소를 각각 넘겼습니다. ka 는 30, kb 는 40(불변 정수 객체)을 가리킵니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-30", changed: true },
          { name: "kb", scope: "local", targetId: "obj-40", changed: true },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",
            mutability: "가변",
            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", mutability: "불변", valueText: "30" },
          { id: "obj-40", typeLabel: "int 객체", mutability: "불변", valueText: "40" },
        ],
        outputs: [],
      },
      {
        activeLine: 4,
        lineAnnotation: "변수 재할당",
        title: "4단계: temp = ka (temp 도 30 을 가리킴)",
        description: "지역 변수 temp 가 ka 와 같은 30 객체를 가리킵니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-30" },
          { name: "kb", scope: "local", targetId: "obj-40" },
          { name: "temp", scope: "local", targetId: "obj-30", changed: true },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",
            mutability: "가변",
            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", mutability: "불변", valueText: "30" },
          { id: "obj-40", typeLabel: "int 객체", mutability: "불변", valueText: "40" },
        ],
        outputs: [],
      },
      {
        activeLine: 5,
        lineAnnotation: "화살표 이동",
        title: "5단계: ka = kb (ka 의 화살표만 40 으로 이동)",
        description:
          "ka 에 kb 를 대입하면 리스트 안의 값이 바뀌는 것이 아니라, 지역 변수 ka 의 이름표 화살표만 40 객체로 옮겨 갑니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-40", changed: true },
          { name: "kb", scope: "local", targetId: "obj-40" },
          { name: "temp", scope: "local", targetId: "obj-30" },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",
            mutability: "가변",
            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", mutability: "불변", valueText: "30" },
          { id: "obj-40", typeLabel: "int 객체", mutability: "불변", valueText: "40" },
        ],
        outputs: [],
      },
      {
        activeLine: 6,
        lineAnnotation: "화살표 이동",
        title: "6단계: kb = temp (kb 의 화살표가 30 으로 이동)",
        description:
          "kb 의 화살표만 30 으로 바뀝니다. la 가 가리키는 [30, 40] 리스트 객체는 한 번도 건드리지 않았습니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-40" },
          { name: "kb", scope: "local", targetId: "obj-30", changed: true },
          { name: "temp", scope: "local", targetId: "obj-30" },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",
            mutability: "가변",
            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", mutability: "불변", valueText: "30" },
          { id: "obj-40", typeLabel: "int 객체", mutability: "불변", valueText: "40" },
        ],
        outputs: [],
      },
      {
        activeLine: 9,
        lineAnnotation: "원본 유지 출력",
        title: "7단계: 함수 종료 후 print(la) → [30, 40]",
        description:
          "지역 변수 ka, kb, temp 가 사라지고 원본 리스트 la 를 출력하면 여전히 [30, 40] 이 나옵니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list" }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",
            mutability: "가변",
            valueText: "[30, 40]",
          },
        ],
        outputs: ["[30, 40]"],
      },
    ],
  },
  case2: {
    key: "case2",
    tabLabel: "사례 2. 리스트 자체 전달",
    badgeText: "원본 변경됨",
    filename: "chapter06_case2_list.py",
    code: `la = [30, 40]

def fsw(ka):
    temp = ka[0]
    ka[0] = ka[1]
    ka[1] = temp

fsw(la)
print(la)`,
    summary:
      "리스트 자체(la)를 전달하면 매개변수 ka와 la가 같은 리스트 객체를 가리키게 되어, 함수 내부의 원소 수정이 원본에 반영됩니다.",
    steps: [
      {
        activeLine: null,
        title: "실행 전 상태",
        description:
          "리스트 자체를 함수에 넘겼을 때 두 변수가 어떻게 같은 객체를 공유하는지 확인합니다.",
        variables: [],
        objects: [],
        outputs: [],
      },
      {
        activeLine: 1,
        lineAnnotation: "리스트 객체 생성",
        title: "1단계: la 가 리스트 객체 [30, 40] 을 가리킴",
        description: "전역 변수 la 가 메모리 속 가변 리스트 객체 [30, 40] 을 가리킵니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list", changed: true }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (공유 대상)",
            mutability: "가변",
            valueText: "[30, 40]",
            changed: true,
          },
        ],
        outputs: [],
      },
      {
        activeLine: 3,
        lineAnnotation: "함수 정의",
        title: "2단계: fsw(ka) 함수 정의",
        description: "리스트 하나를 받아 내부 원소 0번과 1번을 교환하는 함수를 정의합니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list" }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (공유 대상)",
            mutability: "가변",
            valueText: "[30, 40]",
          },
        ],
        outputs: [],
      },
      {
        activeLine: 8,
        lineAnnotation: "같은 객체 공유",
        title: "3단계: fsw(la) 호출 → ka 와 la 가 같은 리스트를 가리킴",
        description:
          "la 를 인수로 넘기면 새로운 리스트가 복사되는 것이 아니라, 지역 매개변수 ka 도 la 와 똑같은 리스트 객체 [30, 40] 을 가리킵니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-list", changed: true },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (la, ka 공유)",
            mutability: "가변",
            valueText: "[30, 40]",
          },
        ],
        outputs: [],
      },
      {
        activeLine: 4,
        lineAnnotation: "임시 보관",
        title: "4단계: temp = ka[0] (temp 가 30 을 가리킴)",
        description: "공유 중인 리스트의 0번 칸 값 30 을 지역 변수 temp 에 보관합니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-list" },
          { name: "temp", scope: "local", targetId: "obj-30", changed: true },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (la, ka 공유)",
            mutability: "가변",
            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", mutability: "불변", valueText: "30" },
        ],
        outputs: [],
      },
      {
        activeLine: 5,
        lineAnnotation: "객체 내부 수정",
        title: "5단계: ka[0] = ka[1] → 리스트 객체 내부가 [40, 40] 으로 변경",
        description:
          "ka 자체를 재할당한 것이 아니라 ka[0] 으로 객체 안의 0번 칸을 직접 고쳤으므로, la 가 가리키는 리스트 내용도 [40, 40] 이 됩니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-list" },
          { name: "temp", scope: "local", targetId: "obj-30" },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (la, ka 공유)",
            mutability: "가변",
            valueText: "[40, 40]",
            changed: true,
          },
          { id: "obj-30", typeLabel: "int 객체", mutability: "불변", valueText: "30" },
        ],
        outputs: [],
      },
      {
        activeLine: 6,
        lineAnnotation: "객체 내부 수정",
        title: "6단계: ka[1] = temp → 리스트 객체 내부가 [40, 30] 으로 변경",
        description:
          "리스트의 1번 칸에 temp(30) 를 넣어 공유된 리스트 객체가 [40, 30] 으로 완전히 교환되었습니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-list" },
          { name: "temp", scope: "local", targetId: "obj-30" },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (la, ka 공유)",
            mutability: "가변",
            valueText: "[40, 30]",
            changed: true,
          },
          { id: "obj-30", typeLabel: "int 객체", mutability: "불변", valueText: "30" },
        ],
        outputs: [],
      },
      {
        activeLine: 9,
        lineAnnotation: "변경 반영 출력",
        title: "7단계: 함수 종료 후 print(la) → [40, 30]",
        description:
          "ka 는 사라졌지만, 공유하던 리스트 객체 자체가 수정되었으므로 밖에서 print(la) 를 실행하면 바뀐 결과 [40, 30] 이 출력됩니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list" }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",
            mutability: "가변",
            valueText: "[40, 30]",
          },
        ],
        outputs: ["[40, 30]"],
      },
    ],
  },
  case3: {
    key: "case3",
    tabLabel: "사례 3. 딕셔너리 전달",
    badgeText: "내부 정보 변경됨",
    filename: "chapter06_case3_dict.py",
    code: `da = {"이름": "홍길동", "나이": 20}

def fdw(ka):
    ka["이름"] = "전우치"

fdw(da)
print(da)`,
    summary:
      "딕셔너리도 가변 객체이므로, 함수 내부에서 키를 통해 값을 변경하면 같은 딕셔너리 객체를 가리키는 da에도 변경이 반영됩니다.",
    steps: [
      {
        activeLine: null,
        title: "실행 전 상태",
        description:
          "딕셔너리 객체를 함수에 전달하고 내부 항목을 수정할 때의 참조 흐름을 확인합니다.",
        variables: [],
        objects: [],
        outputs: [],
      },
      {
        activeLine: 1,
        lineAnnotation: "딕셔너리 객체 생성",
        title: '1단계: da 가 {"이름": "홍길동", "나이": 20} 객체를 가리킴',
        description:
          "전역 변수 da 가 가변 딕셔너리 객체를 가리킵니다.",
        variables: [{ name: "da", scope: "global", targetId: "obj-dict", changed: true }],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체",
            mutability: "가변",
            valueText: '{"이름": "홍길동", "나이": 20}',
            changed: true,
          },
        ],
        outputs: [],
      },
      {
        activeLine: 3,
        lineAnnotation: "함수 정의",
        title: "2단계: fdw(ka) 함수 정의",
        description: "딕셔너리를 받아 '이름' 항목을 바꾸는 함수를 정의합니다.",
        variables: [{ name: "da", scope: "global", targetId: "obj-dict" }],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체",
            mutability: "가변",
            valueText: '{"이름": "홍길동", "나이": 20}',
          },
        ],
        outputs: [],
      },
      {
        activeLine: 6,
        lineAnnotation: "같은 객체 공유",
        title: "3단계: fdw(da) 호출 → ka 도 같은 딕셔너리 객체를 가리킴",
        description:
          "지역 매개변수 ka 가 전역 변수 da 와 동일한 딕셔너리 객체를 가리키도록 연결됩니다.",
        variables: [
          { name: "da", scope: "global", targetId: "obj-dict" },
          { name: "ka", scope: "local", targetId: "obj-dict", changed: true },
        ],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체 (da, ka 공유)",
            mutability: "가변",
            valueText: '{"이름": "홍길동", "나이": 20}',
          },
        ],
        outputs: [],
      },
      {
        activeLine: 4,
        lineAnnotation: "객체 내부 수정",
        title: '4단계: ka["이름"] = "전우치" → 딕셔너리 내부 값 변경',
        description:
          '공유하고 있는 딕셔너리 객체 내부의 "이름" 키 값이 "전우치" 로 직접 바뀝니다.',
        variables: [
          { name: "da", scope: "global", targetId: "obj-dict" },
          { name: "ka", scope: "local", targetId: "obj-dict" },
        ],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체 (da, ka 공유)",
            mutability: "가변",
            valueText: '{"이름": "전우치", "나이": 20}',
            changed: true,
          },
        ],
        outputs: [],
      },
      {
        activeLine: 7,
        lineAnnotation: "변경 반영 출력",
        title: "5단계: 함수 종료 후 print(da) → 변경된 딕셔너리 출력",
        description:
          "함수가 끝난 뒤에도 딕셔너리 객체 내부의 변경은 그대로 남아 있어 '전우치'로 바뀐 딕셔너리가 출력됩니다.",
        variables: [{ name: "da", scope: "global", targetId: "obj-dict" }],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체",
            mutability: "가변",
            valueText: '{"이름": "전우치", "나이": 20}',
          },
        ],
        outputs: ["{'이름': '전우치', '나이': 20}"],
      },
    ],
  },
};

const CASE_ORDER: CaseKey[] = ["case1", "case2", "case3"];

export function Chapter06Lab() {
  const [activeCaseKey, setActiveCaseKey] = useState<CaseKey>("case1");
  const [stepIndex, setStepIndex] = useState(0);

  const activeCase = CASES[activeCaseKey];
  const currentStep = activeCase.steps[stepIndex] ?? activeCase.steps[0];

  const handleSelectCase = (key: CaseKey) => {
    setActiveCaseKey(key);
    setStepIndex(0);
  };

  return (
    <SimulatorFrame
      title="변수명과 객체 참조 화살표 시뮬레이터"
      subtitle="세 가지 사례를 전환하며 변수 이름표(전역/지역)와 실제 메모리 객체가 어떻게 연결되는지 비교하세요."
      filename={activeCase.filename}
      code={activeCase.code}
      activeLine={currentStep.activeLine}
      lineAnnotation={currentStep.lineAnnotation}
      stepIndex={stepIndex}
      totalSteps={activeCase.steps.length}
      stepTitle={currentStep.title}
      stepDescription={currentStep.description}
      outputs={currentStep.outputs}
      onPrev={() => setStepIndex((prev) => Math.max(0, prev - 1))}
      onNext={() =>
        setStepIndex((prev) =>
          Math.min(activeCase.steps.length - 1, prev + 1)
        )
      }
      onReset={() => setStepIndex(0)}
      topControls={
        <div className="space-y-2.5">
          <div className="flex flex-wrap gap-2">
            {CASE_ORDER.map((key) => {
              const item = CASES[key];
              const isSelected = key === activeCaseKey;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleSelectCase(key)}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold transition-colors ${
                    isSelected
                      ? "border-blue-950 bg-blue-950 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-blue-950"
                  }`}
                >
                  <span>{item.tabLabel}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${
                      isSelected
                        ? "bg-blue-700 text-white"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {item.badgeText}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-xs leading-relaxed text-slate-600">
            {activeCase.summary}
          </p>
        </div>
      }
    >
      <div className="space-y-5">
        {/* 변수명 영역 vs 메모리 객체 영역 */}
        {currentStep.variables.length === 0 ? (
          <div className="flex min-h-[200px] flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center">
            <p className="text-sm font-bold text-blue-950">
              변수 이름표와 메모리 객체 비교 준비 완료
            </p>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-600">
              &apos;다음 단계&apos;를 누르면 왼쪽에 변수 이름표가, 오른쪽에 실제 데이터 객체가
              생성되며 서로를 가리키는 참조 화살표가 나타납니다.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1.35fr]">
            {/* 왼쪽: 변수 이름표 */}
            <div className="space-y-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">
                  변수명 (이름표)
                </span>
                <span className="text-[10px] font-semibold text-slate-500">
                  가리키는 대상
                </span>
              </div>

              {currentStep.variables.map((variable) => {
                const targetObj = currentStep.objects.find(
                  (obj) => obj.id === variable.targetId
                );

                return (
                  <div
                    key={`${variable.name}-${variable.targetId}-${stepIndex}`}
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5 ${
                      variable.changed
                        ? "animate-value-change border-blue-500"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          variable.scope === "global"
                            ? "bg-slate-200 text-slate-700"
                            : "bg-blue-100 text-blue-800"
                        }`}
                      >
                        {variable.scope === "global" ? "전역" : "지역"}
                      </span>
                      <span className="font-mono text-sm font-bold text-blue-950">
                        {variable.name}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                      <span aria-hidden="true">→</span>
                      <span className="max-w-[110px] truncate rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 font-mono text-[11px] text-blue-900">
                        {targetObj ? targetObj.valueText : "-"}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 오른쪽: 메모리 객체 상자 */}
            <div className="space-y-2.5 rounded-xl border border-blue-200 bg-blue-50/30 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-950">
                  메모리 객체 (실제 데이터)
                </span>
                <span className="text-[10px] font-semibold text-blue-700">
                  가변성 구분
                </span>
              </div>

              {currentStep.objects.map((obj) => {
                const pointingVars = currentStep.variables
                  .filter((v) => v.targetId === obj.id)
                  .map((v) => v.name);

                return (
                  <div
                    key={`${obj.id}-${obj.valueText}-${stepIndex}`}
                    className={`rounded-lg border p-3 ${
                      obj.changed
                        ? "animate-value-change border-blue-600"
                        : "border-blue-100 bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-slate-600">
                        {obj.typeLabel}
                      </span>
                      <span
                        className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                          obj.mutability === "가변"
                            ? "bg-blue-950 text-white"
                            : "bg-slate-200 text-slate-700"
                        }`}
                      >
                        {obj.mutability} 객체
                      </span>
                    </div>

                    <div className="mt-2 rounded bg-slate-900 px-3 py-2 font-mono text-xs font-semibold text-slate-100 sm:text-sm">
                      {obj.valueText}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-slate-500">
                        연결된 변수:
                      </span>
                      {pointingVars.length > 0 ? (
                        pointingVars.map((vName) => (
                          <span
                            key={vName}
                            className="rounded border border-blue-200 bg-blue-50 px-1.5 py-0.5 font-mono text-[11px] font-bold text-blue-800"
                          >
                            {vName}
                          </span>
                        ))
                      ) : (
                        <span className="text-[11px] text-slate-400">없음</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* 가변성 및 재할당 vs 객체 내부 수정 비교 */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
            <p className="font-bold text-blue-950">1. 불변 객체 vs 가변 객체</p>
            <p className="mt-1">
              숫자(int)와 문자열(str)은 내부를 바꿀 수 없는 <strong>불변 객체</strong>이고,
              리스트(list)와 딕셔너리(dict)는 내부 항목을 고칠 수 있는{" "}
              <strong>가변 객체</strong>입니다.
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700">
            <p className="font-bold text-blue-950">2. 변수 재할당 vs 객체 내부 수정</p>
            <p className="mt-1">
              <code className="font-mono font-semibold text-blue-900">ka = kb</code>는
              화살표만 옮기는 <strong>변수 재할당</strong>이라 원본에 영향이 없고,{" "}
              <code className="font-mono font-semibold text-blue-900">ka[0] = ...</code>{" "}
              등은 공유된 <strong>객체 내부 수정</strong>이라 원본에도 반영됩니다.
            </p>
          </div>
        </div>
      </div>
    </SimulatorFrame>
  );
}

