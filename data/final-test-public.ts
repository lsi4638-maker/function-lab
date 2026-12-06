import type { PublicQuizQuestion } from "@/types/final-test";

export const POINTS_PER_QUESTION = 20;
export const TOTAL_QUESTIONS = 5;
export const MAX_FINAL_TEST_SCORE = POINTS_PER_QUESTION * TOTAL_QUESTIONS;

/**
 * 클라이언트 화면 렌더링용 공개 문항 데이터
 * 정답과 해설은 서버 채점 모듈(lib/final-test-grading.ts)에서만 관리합니다.
 */
export const PUBLIC_FINAL_TEST_QUESTIONS: PublicQuizQuestion[] = [
  {
    id: "q1",
    number: 1,
    question: "파이썬에서 함수를 정의할 때 사용하는 키워드는 무엇인가요?",
    options: [
      { index: 0, marker: "①", text: "if" },
      { index: 1, marker: "②", text: "def" },
      { index: 2, marker: "③", text: "for" },
      { index: 3, marker: "④", text: "return" },
    ],
    relatedChapterId: "chapter-02",
    relatedChapterCode: "Chapter 02",
    relatedChapterTitle: "함수의 정의와 호출",
  },
  {
    id: "q2",
    number: 2,
    question: "다음 코드의 출력 결과는 무엇인가요?",
    filename: "quiz_q2.py",
    code: `def add(a, b):
    print(a + b)

add(3, 5)`,
    options: [
      { index: 0, marker: "①", text: "3" },
      { index: 1, marker: "②", text: "5" },
      { index: 2, marker: "③", text: "8" },
      { index: 3, marker: "④", text: "15" },
    ],
    relatedChapterId: "chapter-03",
    relatedChapterCode: "Chapter 03",
    relatedChapterTitle: "매개변수와 인수",
  },
  {
    id: "q3",
    number: 3,
    question: "다음 코드의 마지막 출력 결과는 무엇인가요?",
    filename: "quiz_q3.py",
    code: `ma = 10

def change(ka):
    ka = 20

change(ma)
print(ma)`,
    options: [
      { index: 0, marker: "①", text: "10" },
      { index: 1, marker: "②", text: "20" },
      { index: 2, marker: "③", text: "None" },
      { index: 3, marker: "④", text: "오류 발생" },
    ],
    relatedChapterId: "chapter-04",
    relatedChapterCode: "Chapter 04",
    relatedChapterTitle: "지역 변수와 전역 변수",
  },
  {
    id: "q4",
    number: 4,
    question: "함수의 return은 어떤 역할을 하나요?",
    options: [
      { index: 0, marker: "①", text: "함수를 새로 정의한다." },
      { index: 1, marker: "②", text: "값을 화면에 출력한다." },
      { index: 2, marker: "③", text: "함수를 반복 실행한다." },
      { index: 3, marker: "④", text: "결과를 함수를 호출한 곳으로 돌려준다." },
    ],
    relatedChapterId: "chapter-05",
    relatedChapterCode: "Chapter 05",
    relatedChapterTitle: "함수의 반환값",
  },
  {
    id: "q5",
    number: 5,
    question: "다음 코드의 출력 결과는 무엇인가요?",
    filename: "quiz_q5.py",
    code: `la = [30, 40]

def change(ka):
    ka[0] = 50

change(la)
print(la)`,
    options: [
      { index: 0, marker: "①", text: "[30, 40]" },
      { index: 1, marker: "②", text: "[50, 40]" },
      { index: 2, marker: "③", text: "[30, 50]" },
      { index: 3, marker: "④", text: "[50, 50]" },
    ],
    relatedChapterId: "chapter-06",
    relatedChapterCode: "Chapter 06",
    relatedChapterTitle: "리스트와 딕셔너리의 함수 전달",
  },
];

