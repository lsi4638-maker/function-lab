import {
  MAX_FINAL_TEST_SCORE,
  POINTS_PER_QUESTION,
  PUBLIC_FINAL_TEST_QUESTIONS,
  TOTAL_QUESTIONS,
} from "@/data/final-test-public";
import type {
  FinalTestGradingResponse,
  GradedQuestionResult,
} from "@/types/final-test";

interface AnswerKeyEntry {
  correctOptionIndex: number;
  explanation: string;
}

/**
 * 서버 전용 정답 및 해설 데이터
 * 클라이언트 번들에 포함되지 않도록 서버 모듈에서만 참조합니다.
 */
const FINAL_TEST_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  q1: {
    correctOptionIndex: 1,
    explanation: "def는 새로운 함수를 정의하는 키워드입니다.",
  },
  q2: {
    correctOptionIndex: 2,
    explanation: "a에 3, b에 5가 전달되므로 8이 출력됩니다.",
  },
  q3: {
    correctOptionIndex: 0,
    explanation:
      "함수 내부의 지역 변수 ka를 재할당해도 함수 밖의 ma는 변경되지 않습니다.",
  },
  q4: {
    correctOptionIndex: 3,
    explanation:
      "return을 사용하면 함수의 결과를 호출한 곳으로 전달할 수 있습니다.",
  },
  q5: {
    correctOptionIndex: 1,
    explanation:
      "ka와 la가 동일한 리스트를 가리키므로 첫 번째 원소를 수정하면 원본 리스트도 변경됩니다.",
  },
};

export interface ValidationFailure {
  ok: false;
  error: string;
  missingFields: string[];
}

export interface ValidationSuccess {
  ok: true;
  studentName: string;
  studentId: string;
  department: string;
  answers: Record<string, number>;
  praiseComment1: string;
  praiseComment2: string;
}

export function validateFinalTestPayload(
  raw: unknown
): ValidationFailure | ValidationSuccess {
  if (!raw || typeof raw !== "object") {
    return {
      ok: false,
      error: "잘못된 요청 형식입니다.",
      missingFields: ["studentName", "studentId", "answers"],
    };
  }

  const body = raw as Record<string, unknown>;
  const studentName =
    typeof body.studentName === "string" ? body.studentName.trim() : "";
  const studentId =
    typeof body.studentId === "string" ? body.studentId.trim() : "";
  const department =
    typeof body.department === "string" ? body.department.trim() : "";
  const praiseComment1 =
    typeof body.praiseComment1 === "string" ? body.praiseComment1.trim() : "";
  const praiseComment2 =
    typeof body.praiseComment2 === "string" ? body.praiseComment2.trim() : "";

  const missingFields: string[] = [];
  if (!studentName) {
    missingFields.push("studentName");
  }
  if (!studentId) {
    missingFields.push("studentId");
  }
  if (!department) {
    missingFields.push("department");
  }

  const rawAnswers =
    body.answers && typeof body.answers === "object"
      ? (body.answers as Record<string, unknown>)
      : {};

  const parsedAnswers: Record<string, number> = {};
  const unansweredNumbers: number[] = [];

  for (const question of PUBLIC_FINAL_TEST_QUESTIONS) {
    const val = rawAnswers[question.id];
    const isValidOption =
      typeof val === "number" &&
      Number.isInteger(val) &&
      val >= 0 &&
      val < question.options.length;

    if (!isValidOption) {
      unansweredNumbers.push(question.number);
    } else {
      parsedAnswers[question.id] = val;
    }
  }

  if (unansweredNumbers.length > 0) {
    missingFields.push("answers");
  }
  if (!praiseComment1) {
    missingFields.push("praiseComment1");
  }
  if (!praiseComment2) {
    missingFields.push("praiseComment2");
  }

  if (missingFields.length > 0) {
    const messages: string[] = [];
    if (!studentName) messages.push("이름");
    if (!studentId) messages.push("학번");
    if (!department) messages.push("학과");
    if (unansweredNumbers.length > 0) {
      messages.push(`${unansweredNumbers.join(", ")}번 문항 답안`);
    }
    if (!praiseComment1) messages.push("칭찬 코멘트 1");
    if (!praiseComment2) messages.push("칭찬 코멘트 2");

    return {
      ok: false,
      error: `다음 항목을 입력하거나 선택해 주세요: ${messages.join(", ")}`,
      missingFields,
    };
  }

  return {
    ok: true,
    studentName,
    studentId,
    department,
    answers: parsedAnswers,
    praiseComment1,
    praiseComment2,
  };
}

export interface InternalGradedSubmission {
  response: FinalTestGradingResponse;
  correctAnswersOneBased: number[];
  selectedAnswersOneBased: number[];
  questionScores: number[];
}

function formatKstDateTime(date: Date): string {
  const formatter = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
  return formatter.format(date);
}

export function gradeFinalTestSubmission(
  input: ValidationSuccess
): InternalGradedSubmission {
  const now = new Date();
  const submittedAt = now.toISOString();
  const submittedAtKst = formatKstDateTime(now);
  let score = 0;
  let correctCount = 0;

  const correctAnswersOneBased: number[] = [];
  const selectedAnswersOneBased: number[] = [];
  const questionScores: number[] = [];

  const results: GradedQuestionResult[] = PUBLIC_FINAL_TEST_QUESTIONS.map(
    (question) => {
      const answerEntry = FINAL_TEST_ANSWER_KEY[question.id];
      const selectedOptionIndex = input.answers[question.id];
      const selectedOption = question.options[selectedOptionIndex];
      const correctOption = question.options[answerEntry.correctOptionIndex];
      const isCorrect = selectedOptionIndex === answerEntry.correctOptionIndex;
      const pointsEarned = isCorrect ? POINTS_PER_QUESTION : 0;

      if (isCorrect) {
        score += POINTS_PER_QUESTION;
        correctCount += 1;
      }

      // 0~3 인덱스를 Google Apps Script 요구 형식(1~4 정수)으로 변환합니다.
      correctAnswersOneBased.push(answerEntry.correctOptionIndex + 1);
      selectedAnswersOneBased.push(selectedOptionIndex + 1);
      questionScores.push(pointsEarned);

      return {
        questionId: question.id,
        number: question.number,
        question: question.question,
        code: question.code,
        filename: question.filename,
        options: question.options,
        selectedOptionIndex,
        selectedOptionMarker: selectedOption.marker,
        selectedOptionText: selectedOption.text,
        correctOptionIndex: answerEntry.correctOptionIndex,
        correctOptionMarker: correctOption.marker,
        correctOptionText: correctOption.text,
        isCorrect,
        pointsEarned,
        explanation: answerEntry.explanation,
        relatedChapterId: question.relatedChapterId,
        relatedChapterCode: question.relatedChapterCode,
        relatedChapterTitle: question.relatedChapterTitle,
      };
    }
  );

  return {
    response: {
      submittedAt,
      submittedAtKst,
      studentName: input.studentName,
      studentId: String(input.studentId),
      department: input.department,
      score,
      maxScore: MAX_FINAL_TEST_SCORE,
      pointsPerQuestion: POINTS_PER_QUESTION,
      correctCount,
      totalQuestions: TOTAL_QUESTIONS,
      questionScores,
      praiseComment1: input.praiseComment1,
      praiseComment2: input.praiseComment2,
      results,
      sheetSaved: true,
      notice: "평가 결과가 Google Sheets에 저장되었습니다.",
    },
    correctAnswersOneBased,
    selectedAnswersOneBased,
    questionScores,
  };
}
