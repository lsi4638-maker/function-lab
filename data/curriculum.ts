import type { CurriculumItem } from "@/types/curriculum";

export const CURRICULUM_ITEMS: CurriculumItem[] = [
  {
    id: "chapter-01",
    order: 1,
    code: "Chapter 01",
    title: "함수란 무엇인가?",
    fullTitle: "Chapter 01. 함수란 무엇인가?",
    kind: "chapter",
    estimatedMinutes: 10,
    summary:
      "특정 작업을 수행하는 코드를 하나로 묶어 필요할 때마다 반복해서 사용할 수 있도록 만든 함수의 개념과 입력-처리-결과 흐름을 배웁니다.",
    learningObjectives: [
      "함수가 특정 작업을 수행하는 코드 묶음이며 재사용을 위해 사용된다는 점을 이해합니다.",
      "함수를 사용하지 않은 반복 코드와 함수를 사용한 코드의 차이를 비교합니다.",
      "입력-처리-결과의 흐름을 이해하고, 모든 함수에 입력이나 반환값이 꼭 필요한 것은 아님을 압니다.",
    ],
    concepts: [
      {
        id: "ch01-c1",
        title: "코드를 하나로 묶어 재사용하는 도구, 함수",
        paragraphs: [
          "함수는 특정 작업을 수행하는 코드를 하나로 묶어 이름을 붙여 둔 것입니다. 한 번 만들어 두면 같은 코드를 여러 번 복사해 적지 않고도 필요할 때마다 이름만 불러 반복해서 사용할 수 있습니다.",
          "일상생활의 자판기나 전자레인지처럼, 정해진 입력을 넣으면 내부의 정해진 과정을 거쳐 결과를 내보내는 기계라고 생각하면 쉽습니다.",
        ],
        keyPoint:
          "함수를 사용하면 중복 코드가 줄어들고, 수정이 필요할 때 함수 내부만 고치면 되어 관리가 쉬워집니다.",
      },
      {
        id: "ch01-c2",
        title: "항상 입력과 반환값이 있어야 할까?",
        paragraphs: [
          "많은 함수가 입력을 받아 계산 결과를 돌려주지만, 모든 경우에 입력이나 명시적인 반환값이 필요한 것은 아닙니다.",
        ],
        bullets: [
          {
            label: "입력도 반환값도 없는 함수",
            description: "단순히 정해진 안내 문구를 화면에 출력만 할 때 사용합니다.",
          },
          {
            label: "입력만 있고 반환값은 없는 함수",
            description: "전달받은 이름이나 점수를 화면에 출력만 하고 값을 돌려주지 않습니다.",
          },
          {
            label: "입력과 반환값이 모두 있는 함수",
            description: "값을 받아 계산한 결과를 돌려주어 다음 계산에 이어서 사용합니다.",
          },
        ],
      },
    ],
    interactiveLab: {
      title: "함수 기계(입력-처리-결과) 및 코드 비교 실습",
      description:
        "함수를 쓰지 않은 코드와 함수를 쓴 코드를 비교하고, 입력값을 바꾸어 함수 기계의 단계별 실행을 확인합니다.",
      taskPrompt:
        "입력 숫자를 변경해 보면서 '입력 → 처리 → 결과'가 어떻게 연결되는지 단계별로 확인해 보세요.",
      starterCode: `def double(x):
    result = x * 2
    return result

answer = double(5)
print(answer)`,
      engineStatus: "ready",
    },
  },
  {
    id: "chapter-02",
    order: 2,
    code: "Chapter 02",
    title: "함수의 정의와 호출",
    fullTitle: "Chapter 02. 함수의 정의와 호출",
    kind: "chapter",
    estimatedMinutes: 12,
    summary:
      "함수를 미리 만들어 두는 '정의'와 실제로 실행시키는 '호출'의 차이를 이해하고 파이썬 함수 문법의 각 요소를 익힙니다.",
    learningObjectives: [
      "함수 정의(Definition)와 함수 호출(Call)의 실행 시점 차이를 구분합니다.",
      "함수 정의 단계에서는 화면 출력이 일어나지 않음을 직접 확인합니다.",
      "def, 함수 이름, 괄호(), 콜론(:), 들여쓰기의 역할을 설명할 수 있습니다.",
    ],
    concepts: [
      {
        id: "ch02-c1",
        title: "정의는 준비, 호출은 실행",
        paragraphs: [
          "함수를 정의하는 것은 '이런 일을 할 수 있는 기능을 미리 만들어 두는 것'입니다. 따라서 def 로 함수를 작성한 직후에는 함수 안의 코드가 실행되지 않으며 아무런 출력도 발생하지 않습니다.",
          "실제로 함수 안의 코드를 움직이게 하려면 함수 이름 뒤에 괄호를 붙여 호출(Call)해야 합니다.",
        ],
        keyPoint:
          "def hello(): 만 작성했을 때는 출력이 없고, hello() 를 호출해야 비로소 내부 코드가 실행됩니다.",
      },
      {
        id: "ch02-c2",
        title: "파이썬 함수 문법 5가지 구성 요소",
        paragraphs: [
          "def hello(): 와 그 아래 들여쓰기된 코드는 각각 분명한 역할을 가지고 있습니다.",
        ],
        bullets: [
          {
            label: "def",
            description: "함수를 새로 정의하겠다는 파이썬의 예약어(define의 약자)입니다.",
          },
          {
            label: "함수 이름 (hello)",
            description: "나중에 이 함수를 부를 때 사용할 고유한 이름입니다.",
          },
          {
            label: "괄호 ()",
            description: "함수가 외부에서 값을 받을 때 그 자리를 표시하는 기호입니다. 받을 값이 없어도 꼭 적습니다.",
          },
          {
            label: "콜론 :",
            description: "함수 머리 부분이 끝나고 이제부터 함수 본문이 시작됨을 알립니다.",
          },
          {
            label: "들여쓰기 (공백 4칸)",
            description: "이 함수 안에 포함된 코드가 어디까지인지 구분하는 기준입니다.",
          },
        ],
      },
    ],
    codeExample: {
      title: "함수 정의와 호출 예제",
      filename: "chapter02_hello.py",
      description:
        "hello 함수를 먼저 정의한 뒤, 아래 줄에서 호출했을 때 출력이 실행되는 흐름을 확인합니다.",
      code: `def hello():
    print("안녕하세요!")

hello()`,
      expectedOutput: `안녕하세요!`,
    },
    interactiveLab: {
      title: "정의 vs 호출 단계별 실행 실습",
      description:
        "함수 정의 단계에서는 출력이 발생하지 않고, 호출이 실행될 때 함수 내부로 이동하는 과정을 확인합니다.",
      taskPrompt:
        "다음 단계 버튼을 눌러 정의 단계와 호출 단계의 차이를 비교하고, 'hello() 직접 호출하기' 버튼도 눌러 보세요.",
      starterCode: `def hello():
    print("안녕하세요!")

hello()`,
      engineStatus: "ready",
    },
  },
  {
    id: "chapter-03",
    order: 3,
    code: "Chapter 03",
    title: "매개변수와 인수",
    fullTitle: "Chapter 03. 매개변수와 인수",
    kind: "chapter",
    estimatedMinutes: 15,
    summary:
      "함수 바깥의 값을 함수 안으로 전달하는 인수(Argument)와 매개변수(Parameter)의 연결 원리를 확인합니다.",
    learningObjectives: [
      "호출할 때 건네주는 인수(ma, mb)와 함수가 받는 매개변수(ka, kb)를 구분합니다.",
      "인수와 매개변수의 변수 이름이 같을 필요가 없음을 이해합니다.",
      "위치 인수는 적힌 순서대로 첫 번째는 첫 번째로, 두 번째는 두 번째로 전달됨을 확인합니다.",
    ],
    concepts: [
      {
        id: "ch03-c1",
        title: "인수(Argument)와 매개변수(Parameter)의 연결",
        paragraphs: [
          "함수를 호출할 때 괄호 안에 넣어 전달하는 값이나 변수를 인수(Argument)라고 하고, 함수를 정의할 때 괄호 안에서 그 값을 받아 저장하는 변수를 매개변수(Parameter)라고 합니다.",
          "add(ma, mb) 를 호출하면 ma 가 가리키는 값이 첫 번째 매개변수 ka 에, mb 가 가리키는 값이 두 번째 매개변수 kb 에 순서대로 전달됩니다.",
        ],
        keyPoint:
          "인수(ma, mb)와 매개변수(ka, kb)의 이름이 달라도 상관없으며, 위치 인수는 왼쪽부터 순서대로 짝지어 전달됩니다.",
      },
    ],
    codeExample: {
      title: "위치 인수의 순서대로 전달하기",
      filename: "chapter03_params.py",
      description:
        "외부 변수 ma, mb의 값이 각각 매개변수 ka, kb로 전달되어 더해지는 과정을 확인합니다.",
      code: `ma = 10
mb = 20

def add(ka, kb):
    print(ka + kb)

add(ma, mb)`,
      expectedOutput: `30`,
    },
    interactiveLab: {
      title: "매개변수 값 전달 화살표 시뮬레이터",
      description:
        "ma와 mb의 값을 직접 바꾸면서 함수 호출 시 값이 순서대로 복사·전달되는 과정을 확인합니다.",
      taskPrompt:
        "ma와 mb의 값을 바꾸어 본 뒤, 각 단계를 따라가며 ka와 kb가 어떤 값을 받는지 확인해 보세요.",
      starterCode: `ma = 10
mb = 20

def add(ka, kb):
    print(ka + kb)

add(ma, mb)`,
      engineStatus: "ready",
    },
  },
  {
    id: "chapter-04",
    order: 4,
    code: "Chapter 04",
    title: "지역 변수와 전역 변수",
    fullTitle: "Chapter 04. 지역 변수와 전역 변수",
    kind: "chapter",
    estimatedMinutes: 16,
    summary:
      "두 변수의 값을 바꾸는 교환 함수를 통해 함수 밖 전역 변수 영역과 함수 안 지역 변수 영역이 어떻게 분리되는지 배웁니다.",
    learningObjectives: [
      "함수 밖 전역 변수(ma, mb)와 함수 안 지역 변수(ka, kb, temp)의 영역 차이를 구분합니다.",
      "함수 실행이 끝나면 지역 변수가 사라져 함수 밖에서 접근할 수 없음을 이해합니다.",
      "함수 안 출력과 함수 밖 출력이 서로 다르게 나오는 이유를 설명할 수 있습니다.",
    ],
    concepts: [
      {
        id: "ch04-c1",
        title: "전역 변수 영역과 지역 변수 영역의 분리",
        paragraphs: [
          "함수 밖에서 만든 변수(ma, mb)는 프로그램 전체에서 보이는 전역 변수이고, 함수 안에서 만든 매개변수(ka, kb)와 변수(temp)는 그 함수 안에서만 잠깐 쓰이는 지역 변수입니다.",
          "fsw(ma, mb) 가 실행될 때 ma 와 mb 의 값이 ka 와 kb 로 전달될 뿐, 두 변수는 서로 다른 공간에 존재합니다. 따라서 함수 안에서 ka 와 kb 의 값을 서로 바꾸어도 함수 밖의 ma 와 mb 는 원래 값 그대로 유지됩니다.",
        ],
        keyPoint:
          "함수 안에서는 바뀐 ka, kb 값(예: 20 10)이 출력되지만, 함수가 끝나면 지역 변수는 사라지고 밖에서는 원래 ma, mb 값(예: 10 20)이 출력됩니다.",
      },
    ],
    codeExample: {
      title: "변수 교환(Swap) 함수로 이해하는 지역과 전역",
      filename: "chapter04_swap_scope.py",
      description:
        "함수 내부에서 두 매개변수 값을 교환한 뒤 함수 안과 밖의 출력 결과를 비교합니다.",
      code: `ma = 10
mb = 20

def fsw(ka, kb):
    temp = ka
    ka = kb
    kb = temp
    print(ka, kb)

fsw(ma, mb)
print(ma, mb)`,
      expectedOutput: `20 10
10 20`,
    },
    interactiveLab: {
      title: "전역/지역 영역 분리 및 교환 시뮬레이터",
      description:
        "ma, mb의 초기값을 바꾸고 정의 → 호출 → 교환 → 종료까지의 모든 실행 단계를 추적합니다.",
      taskPrompt:
        "각 줄이 실행될 때 전역 영역과 지역 영역의 변수가 어떻게 바뀌고 사라지는지 확인해 보세요.",
      starterCode: `ma = 10
mb = 20

def fsw(ka, kb):
    temp = ka
    ka = kb
    kb = temp
    print(ka, kb)

fsw(ma, mb)
print(ma, mb)`,
      engineStatus: "ready",
    },
  },
  {
    id: "chapter-05",
    order: 5,
    code: "Chapter 05",
    title: "함수의 반환값",
    fullTitle: "Chapter 05. 함수의 반환값",
    kind: "chapter",
    estimatedMinutes: 15,
    summary:
      "화면에 글자를 보여 주는 print()와 계산 결과를 호출한 곳으로 되돌려 주는 return의 결정적 차이를 비교합니다.",
    learningObjectives: [
      "print()는 화면 출력만 하고 값을 남기지 않음을 이해합니다.",
      "return은 계산 결과를 함수를 호출한 자리로 전달하여 변수에 저장할 수 있게 함을 익힙니다.",
      "return이 없는 함수를 변수에 저장하면 None이 들어가는 이유를 확인합니다.",
    ],
    concepts: [
      {
        id: "ch05-c1",
        title: "print와 return은 역할이 다릅니다",
        paragraphs: [
          "print() 는 사람이 결과를 눈으로 볼 수 있도록 화면에 출력해 주는 기능입니다. 화면에 글자가 나타났더라도 함수 바깥의 코드가 그 결과값을 다시 꺼내어 계산에 사용할 수는 없습니다.",
          "반면 return 은 함수가 계산한 결과값을 자신을 호출한 자리(add(10, 20))로 돌려줍니다. 덕분에 result = add(10, 20) 처럼 결과를 외부 변수에 저장하고 이어서 활용할 수 있습니다.",
        ],
        keyPoint:
          "보여 주기만 할 때는 print(), 결과를 받아 저장하거나 다시 계산할 때는 return을 사용합니다.",
      },
    ],
    codeExample: {
      title: "return으로 계산 결과 돌려받기",
      filename: "chapter05_return.py",
      description:
        "add 함수가 반환한 값을 result 변수에 저장한 뒤 출력하는 과정입니다.",
      code: `def add(a, b):
    return a + b

result = add(10, 20)
print(result)`,
      expectedOutput: `30`,
    },
    interactiveLab: {
      title: "print vs return 비교 시뮬레이터",
      description:
        "return을 사용한 경우와 print만 사용한 경우를 전환하며 result 변수에 저장되는 값을 비교합니다.",
      taskPrompt:
        "상단에서 'return 사용'과 'print만 사용' 모드를 전환하여 result에 저장되는 값의 차이를 확인해 보세요.",
      starterCode: `def add(a, b):
    return a + b

result = add(10, 20)
print(result)`,
      engineStatus: "ready",
    },
  },
  {
    id: "chapter-06",
    order: 6,
    code: "Chapter 06",
    title: "리스트와 딕셔너리의 함수 전달",
    fullTitle: "Chapter 06. 리스트와 딕셔너리의 함수 전달",
    kind: "chapter",
    estimatedMinutes: 18,
    summary:
      "변수 이름과 실제 메모리 객체를 구분해 바라보며, 원소 전달과 리스트·딕셔너리 객체 자체 전달의 차이를 세 가지 사례로 비교합니다.",
    learningObjectives: [
      "변수명(이름표)과 실제 데이터 객체(값 상자)를 구분하여 이해합니다.",
      "숫자·문자열(불변 객체)과 리스트·딕셔너리(가변 객체)의 성질 차이를 설명할 수 있습니다.",
      "변수 재할당(ka = kb)과 객체 내부 수정(ka[0] = ..., ka['이름'] = ...)의 결과 차이를 구별합니다.",
    ],
    concepts: [
      {
        id: "ch06-c1",
        title: "변수명은 이름표, 데이터는 객체입니다",
        paragraphs: [
          "파이썬에서 변수는 값을 직접 품는 상자가 아니라, 메모리 어딘가에 있는 데이터 '객체'를 가리키는 이름표입니다. 함수를 호출해 변수를 넘기면 매개변수는 같은 객체를 함께 가리키게 됩니다.",
        ],
        bullets: [
          {
            label: "불변 객체 (숫자 int, 문자열 str 등)",
            description:
              "객체 안의 값을 직접 고칠 수 없습니다. 함수 안에서 ka = kb 처럼 다른 값을 대입하면 ka 이름표가 새 객체를 가리킬 뿐, 바깥 변수는 바뀌지 않습니다.",
          },
          {
            label: "가변 객체 (리스트 list, 딕셔너리 dict)",
            description:
              "객체 안의 칸이나 항목을 직접 수정할 수 있습니다. 함수 안에서 ka[0] = ... 또는 ka['이름'] = ... 처럼 객체 내부를 수정하면, 같은 객체를 가리키던 바깥 변수 la, da에서도 변경된 결과가 보입니다.",
          },
        ],
        keyPoint:
          "변수 자체에 새 값을 넣는 '변수 재할당'은 연결된 이름표만 바꾸지만, 리스트·딕셔너리의 '객체 내부 수정'은 공유된 객체 자체를 바꿉니다.",
      },
    ],
    codeExample: {
      title: "리스트와 딕셔너리 전달 세 가지 사례",
      filename: "chapter06_mutable.py",
      description:
        "원소만 전달한 경우, 리스트 전체를 전달해 내부를 바꾼 경우, 딕셔너리 내부 값을 바꾼 경우를 차례로 비교합니다.",
      code: `la = [30, 40]

def fsw(ka):
    temp = ka[0]
    ka[0] = ka[1]
    ka[1] = temp

fsw(la)
print(la)`,
      expectedOutput: `[40, 30]`,
    },
    interactiveLab: {
      title: "변수-객체 참조 화살표 비교 시뮬레이터",
      description:
        "세 가지 사례를 선택해 변수 이름표와 메모리 객체 사이의 화살표가 어떻게 연결되고 수정되는지 확인합니다.",
      taskPrompt:
        "사례 1, 사례 2, 사례 3 탭을 오가며 화살표만 바뀌는지, 객체 내부 값이 직접 바뀌는지 비교해 보세요.",
      starterCode: `la = [30, 40]

def fsw(ka, kb):
    temp = ka
    ka = kb
    kb = temp

fsw(la[0], la[1])
print(la)`,
      engineStatus: "ready",
    },
  },
  {
    id: "final-test",
    order: 7,
    code: "Final Test",
    title: "객관식 5문제",
    fullTitle: "Final Test. 객관식 5문제",
    kind: "assessment",
    estimatedMinutes: 10,
    summary:
      "Chapter 01부터 Chapter 06까지 학습한 파이썬 함수의 핵심 개념을 객관식 5문제로 종합 점검합니다.",
    learningObjectives: [
      "함수의 정의와 호출, 매개변수와 인수 개념을 정확히 적용합니다.",
      "지역 변수와 전역 변수의 범위 및 return 문의 동작 결과를 예측합니다.",
      "리스트와 딕셔너리를 함수에 전달했을 때의 실행 결과를 올바르게 판별합니다.",
    ],
    assessment: {
      title: "파이썬 함수 종합 평가 (객관식 5문제)",
      description:
        "각 챕터에서 학습한 내용을 바탕으로 파이썬 함수의 작동 원리를 확인하는 최종 평가 공간입니다.",
      questionCount: 5,
      passingScore: 4,
      guidelines: [
        "총 5개의 객관식 문항(문항당 20점, 총점 100점)으로 구성되며, 서버 API를 통해 안전하게 채점됩니다.",
        "Chapter 01 ~ 06을 모두 학습한 뒤 응시하는 것을 권장합니다.",
        "제출이 성공적으로 완료되면 평가 결과가 Google Sheets에 저장됩니다.",
      ],
      questions: [],
    },
  },
];

export function getCurriculumItemById(id: string): CurriculumItem | undefined {
  return CURRICULUM_ITEMS.find((item) => item.id === id);
}

export function getAdjacentCurriculumItems(id: string): {
  current: CurriculumItem | undefined;
  prev: CurriculumItem | null;
  next: CurriculumItem | null;
} {
  const index = CURRICULUM_ITEMS.findIndex((item) => item.id === id);
  if (index === -1) {
    return { current: undefined, prev: null, next: null };
  }

  return {
    current: CURRICULUM_ITEMS[index],
    prev: index > 0 ? CURRICULUM_ITEMS[index - 1] : null,
    next: index < CURRICULUM_ITEMS.length - 1 ? CURRICULUM_ITEMS[index + 1] : null,
  };
}

export function getNextRecommendedLesson(completedIds: string[]): CurriculumItem {
  const completedSet = new Set(completedIds);
  const firstIncomplete = CURRICULUM_ITEMS.find((item) => !completedSet.has(item.id));
  return firstIncomplete ?? CURRICULUM_ITEMS[0];
}
