"use client";

import { useState } from "react";
import { Flow, Stage } from "./LabVisuals";
import { SimulatorFrame } from "./SimulatorFrame";
import { usePlayback } from "./usePlayback";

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
  valueText: string;
  changed?: boolean;
}

interface Chapter06Step {
  activeLine: number | null;
  description: string;
  variables: VariableRef[];
  objects: MemoryObject[];
  outputs: string[];
}

interface CaseDefinition {
  tabLabel: string;
  filename: string;
  code: string;
  steps: Chapter06Step[];
}

const CASES: Record<CaseKey, CaseDefinition> = {
  case1: {
    tabLabel: "리스트 원소",
    filename: "chapter06_case1_element.py",
    code: `la = [30, 40]

def fsw(ka, kb):
    temp = ka
    ka = kb
    kb = temp

fsw(la[0], la[1])
print(la)`,
    steps: [
      {
        activeLine: null,
        description: "먼저 리스트를 만들고 두 원소를 인수로 전달합니다.",
        variables: [],
        objects: [],
        outputs: [],
      },
      {
        activeLine: 1,
        description: "la가 리스트 하나를 가리킵니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list", changed: true }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",

            valueText: "[30, 40]",
            changed: true,
          },
        ],
        outputs: [],
      },
      {
        activeLine: 3,
        description: "fsw는 두 숫자 객체를 인수로 받습니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list" }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",

            valueText: "[30, 40]",
          },
        ],
        outputs: [],
      },
      {
        activeLine: 8,
        description: "ka와 kb가 각각 숫자 객체 30과 40을 가리킵니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-30", changed: true },
          { name: "kb", scope: "local", targetId: "obj-40", changed: true },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",

            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", valueText: "30" },
          { id: "obj-40", typeLabel: "int 객체", valueText: "40" },
        ],
        outputs: [],
      },
      {
        activeLine: 4,
        description: "temp가 ka와 같은 숫자 객체를 가리킵니다.",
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

            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", valueText: "30" },
          { id: "obj-40", typeLabel: "int 객체", valueText: "40" },
        ],
        outputs: [],
      },
      {
        activeLine: 5,
        description: "ka의 연결이 숫자 객체 40으로 이동합니다.",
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

            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", valueText: "30" },
          { id: "obj-40", typeLabel: "int 객체", valueText: "40" },
        ],
        outputs: [],
      },
      {
        activeLine: 6,
        description: "kb의 연결이 temp가 가리키는 30으로 이동합니다.",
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

            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", valueText: "30" },
          { id: "obj-40", typeLabel: "int 객체", valueText: "40" },
        ],
        outputs: [],
      },
      {
        activeLine: 9,
        description: "지역 연결이 사라져도 원본 리스트는 [30, 40]입니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list" }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",

            valueText: "[30, 40]",
          },
        ],
        outputs: ["[30, 40]"],
      },
    ],
  },
  case2: {
    tabLabel: "리스트 전체",
    filename: "chapter06_case2_list.py",
    code: `la = [30, 40]

def fsw(ka):
    temp = ka[0]
    ka[0] = ka[1]
    ka[1] = temp

fsw(la)
print(la)`,
    steps: [
      {
        activeLine: null,
        description: "이번에는 리스트 전체를 인수로 전달합니다.",
        variables: [],
        objects: [],
        outputs: [],
      },
      {
        activeLine: 1,
        description: "la가 리스트 하나를 가리킵니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list", changed: true }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (공유 대상)",

            valueText: "[30, 40]",
            changed: true,
          },
        ],
        outputs: [],
      },
      {
        activeLine: 3,
        description: "fsw는 리스트 하나를 인수로 받습니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list" }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (공유 대상)",

            valueText: "[30, 40]",
          },
        ],
        outputs: [],
      },
      {
        activeLine: 8,
        description: "la와 ka의 두 화살표가 같은 리스트를 가리킵니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-list", changed: true },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (la, ka 공유)",

            valueText: "[30, 40]",
          },
        ],
        outputs: [],
      },
      {
        activeLine: 4,
        description: "temp가 0번 칸에 있던 숫자 30을 가리킵니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-list" },
          { name: "temp", scope: "local", targetId: "obj-30", changed: true },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (la, ka 공유)",

            valueText: "[30, 40]",
          },
          { id: "obj-30", typeLabel: "int 객체", valueText: "30" },
        ],
        outputs: [],
      },
      {
        activeLine: 5,
        description: "공유 리스트의 0번 칸이 40으로 바뀝니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-list" },
          { name: "temp", scope: "local", targetId: "obj-30" },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (la, ka 공유)",

            valueText: "[40, 40]",
            changed: true,
          },
          { id: "obj-30", typeLabel: "int 객체", valueText: "30" },
        ],
        outputs: [],
      },
      {
        activeLine: 6,
        description: "공유 리스트의 1번 칸이 temp의 값 30으로 바뀝니다.",
        variables: [
          { name: "la", scope: "global", targetId: "obj-list" },
          { name: "ka", scope: "local", targetId: "obj-list" },
          { name: "temp", scope: "local", targetId: "obj-30" },
        ],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체 (la, ka 공유)",

            valueText: "[40, 30]",
            changed: true,
          },
          { id: "obj-30", typeLabel: "int 객체", valueText: "30" },
        ],
        outputs: [],
      },
      {
        activeLine: 9,
        description: "ka가 사라져도 la는 수정된 [40, 30]을 가리킵니다.",
        variables: [{ name: "la", scope: "global", targetId: "obj-list" }],
        objects: [
          {
            id: "obj-list",
            typeLabel: "list 객체",

            valueText: "[40, 30]",
          },
        ],
        outputs: ["[40, 30]"],
      },
    ],
  },
  case3: {
    tabLabel: "딕셔너리",
    filename: "chapter06_case3_dict.py",
    code: `da = {"이름": "홍길동", "나이": 20}

def fdw(ka):
    ka["이름"] = "전우치"

fdw(da)
print(da)`,
    steps: [
      {
        activeLine: null,
        description: "딕셔너리를 전달해 이름 항목을 바꿔 봅니다.",
        variables: [],
        objects: [],
        outputs: [],
      },
      {
        activeLine: 1,
        description: "da가 이름과 나이 항목을 가진 딕셔너리를 가리킵니다.",
        variables: [{ name: "da", scope: "global", targetId: "obj-dict", changed: true }],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체",

            valueText: '{"이름": "홍길동", "나이": 20}',
            changed: true,
          },
        ],
        outputs: [],
      },
      {
        activeLine: 3,
        description: "fdw는 딕셔너리의 이름 항목을 수정합니다.",
        variables: [{ name: "da", scope: "global", targetId: "obj-dict" }],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체",

            valueText: '{"이름": "홍길동", "나이": 20}',
          },
        ],
        outputs: [],
      },
      {
        activeLine: 6,
        description: "da와 ka가 같은 딕셔너리를 가리킵니다.",
        variables: [
          { name: "da", scope: "global", targetId: "obj-dict" },
          { name: "ka", scope: "local", targetId: "obj-dict", changed: true },
        ],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체 (da, ka 공유)",

            valueText: '{"이름": "홍길동", "나이": 20}',
          },
        ],
        outputs: [],
      },
      {
        activeLine: 4,
        description: "이름 항목만 홍길동에서 전우치로 바뀝니다.",
        variables: [
          { name: "da", scope: "global", targetId: "obj-dict" },
          { name: "ka", scope: "local", targetId: "obj-dict" },
        ],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체 (da, ka 공유)",

            valueText: '{"이름": "전우치", "나이": 20}',
            changed: true,
          },
        ],
        outputs: [],
      },
      {
        activeLine: 7,
        description: "함수 밖에서 수정된 딕셔너리를 확인합니다.",
        variables: [{ name: "da", scope: "global", targetId: "obj-dict" }],
        objects: [
          {
            id: "obj-dict",
            typeLabel: "dict 객체",

            valueText: '{"이름": "전우치", "나이": 20}',
          },
        ],
        outputs: ["{'이름': '전우치', '나이': 20}"],
      },
    ],
  },
};

const CASE_ORDER: CaseKey[] = ["case1", "case2", "case3"];

const SLOTS = { ka: 127, kb: 188, temp: 249 };
const OBJECT_X = 345;
const OBJECT_WIDTH = 258;

function variableY(variable: VariableRef) {
  return variable.scope === "global" ? 57 : SLOTS[variable.name as keyof typeof SLOTS];
}

function objectY(object: MemoryObject) {
  if (object.id === "obj-30") return 150;
  if (object.id === "obj-40") return 224;
  return 57;
}

function objectCells(object: MemoryObject): [string, string | number][] {
  const value = JSON.parse(object.valueText) as number | number[] | Record<string, string | number>;
  if (typeof value === "number") return [];
  return Object.entries(value);
}

function ObjectBlock({ object, previous }: { object: MemoryObject; previous?: MemoryObject }) {
  const cells = objectCells(object);
  const priorCells = previous ? Object.fromEntries(objectCells(previous)) : {};
  const scalar = cells.length === 0;
  const y = objectY(object);
  const width = scalar ? 124 : OBJECT_WIDTH;

  return (
    <g transform={`translate(${OBJECT_X} ${y})`} className={scalar ? "lab-tone-amber" : "lab-tone-mint"}>
      <rect className="lab-node" width={width} height={scalar ? 48 : 82} rx="12" />
      {scalar ? (
        <text className="lab-object-scalar" x={width / 2} y="32">{object.valueText}</text>
      ) : (
        <>
          <text className="lab-object-type" x="13" y="21">{object.typeLabel}</text>
          {cells.map(([key, value], index) => {
            const changed = Boolean(previous) && priorCells[key] !== value;
            const x = 12 + index * 120;
            return (
              <g key={key} transform={`translate(${x} 30)`}>
                <rect className={`lab-object-cell ${changed ? "lab-object-cell-changed" : ""}`} width="114" height="41" rx="7" />
                <text className="lab-object-key" x="9" y="25">{object.id === "obj-list" ? `[${key}]` : key}</text>
                <text key={value} className={`lab-object-value ${changed ? "lab-value-enter" : ""}`} x="106" y="27">{value}</text>
              </g>
            );
          })}
        </>
      )}
    </g>
  );
}

export function Chapter06Lab() {
  const [caseKey, setCaseKey] = useState<CaseKey>("case1");
  const selected = CASES[caseKey];
  const playback = usePlayback(selected.steps.length);
  const { stepIndex, seek } = playback;
  const current = selected.steps[stepIndex];
  const previous = selected.steps[stepIndex - 1];
  const objectById = new Map(current.objects.map((object) => [object.id, object]));
  const variableByName = new Map(current.variables.map((variable) => [variable.name, variable]));
  const referenceSummary = current.variables.map((variable) => {
    const object = variable.targetId ? objectById.get(variable.targetId) : undefined;
    return `${variable.name} → ${object?.valueText ?? "대기"}`;
  }).join(", ");

  function selectCase(key: CaseKey) {
    seek(0);
    setCaseKey(key);
  }

  return (
    <SimulatorFrame filename={selected.filename} code={selected.code} activeLine={current.activeLine}
      stepDescription={current.description} outputs={current.outputs} playback={playback} visualLabel="변수와 메모리 객체"
      settings={
        <div className="lab-segments" role="group" aria-label="참조 사례">
          {CASE_ORDER.map((key) => (
            <button key={key} type="button" aria-pressed={key === caseKey} onClick={() => selectCase(key)}>{CASES[key].tabLabel}</button>
          ))}
        </div>
      }
    >
      <Stage label={referenceSummary || "변수와 메모리 객체가 아직 생성되지 않았습니다."}>
        <rect className="lab-zone" x="329" y="45" width="294" height="237" rx="18" />
        <text className="lab-diagram-caption" x="475" y="31">메모리 객체</text>
        <text className="lab-diagram-caption" x="109" y="31">변수 이름표</text>
        <path className="lab-construction" d="M 31 112 H 187" />
        {!current.objects.length && <text className="lab-diagram-note" x="476" y="171">객체 생성 대기</text>}

        {current.variables.map((variable) => {
          const target = variable.targetId ? objectById.get(variable.targetId) : undefined;
          if (!target) return null;
          const sourceY = variableY(variable) + 20;
          const targetY = objectY(target) + (target.id === "obj-list" || target.id === "obj-dict" ? 40 : 24);
          return (
            <Flow key={`${variable.name}-${target.id}-${variable.changed ? stepIndex : "stable"}`}
              from={[186, sourceY]} to={[OBJECT_X, targetY]}
              tone={variable.scope === "global" ? "sky" : "violet"} active pulse={variable.changed} />
          );
        })}

        {current.variables.map((variable) => (
          <g key={variable.name} className={`lab-tone-${variable.scope === "global" ? "sky" : "violet"}`}>
            <rect className={`lab-node ${variable.changed ? "lab-node-active" : ""}`} x="32" y={variableY(variable)} width="154" height="40" rx="9" />
            <text className="lab-object-key" x="47" y={variableY(variable) + 25}>{variable.scope === "global" ? "전역" : "지역"}</text>
            <text className="lab-object-value" x="169" y={variableY(variable) + 27}>{variable.name}</text>
          </g>
        ))}
        {current.objects.map((object) => (
          <ObjectBlock key={object.id} object={object} previous={previous?.objects.find((item) => item.id === object.id)} />
        ))}
        {!current.variables.some((variable) => variable.scope === "local") && (
          <text className="lab-diagram-note" x="109" y="171">{variableByName.size ? "지역 변수 없음" : "변수 생성 대기"}</text>
        )}
      </Stage>
    </SimulatorFrame>
  );
}
