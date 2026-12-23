export interface QuizOption {
  index: number;
  marker: string;
  text: string;
}

export interface PublicQuizQuestion {
  id: string;
  number: number;
  question: string;
  code?: string;
  filename?: string;
  options: QuizOption[];
  relatedChapterId: string;
  relatedChapterCode: string;
  relatedChapterTitle: string;
}

export interface FinalTestSubmissionRequest {
  studentName: string;
  studentId: string;
  department: string;
  answers: Record<string, number>;
  praiseComment1: string;
  praiseComment2: string;
}

export interface GradedQuestionResult {
  questionId: string;
  number: number;
  question: string;
  code?: string;
  filename?: string;
  options: QuizOption[];
  selectedOptionIndex: number;
  selectedOptionMarker: string;
  selectedOptionText: string;
  correctOptionIndex: number;
  correctOptionMarker: string;
  correctOptionText: string;
  isCorrect: boolean;
  pointsEarned: number;
  explanation: string;
  relatedChapterId: string;
  relatedChapterCode: string;
  relatedChapterTitle: string;
}

/**
 * Google Apps Script 웹 앱으로 전송할 서버 전용 JSON 페이로드 구조
 * correctAnswers, selectedAnswers는 각각 1~4 사이의 정수 5개 배열입니다.
 */
export interface AppsScriptSubmitPayload {
  writeKey: string;
  submittedAt: string;
  name: string;
  studentId: string;
  department: string;
  correctAnswers: number[];
  selectedAnswers: number[];
  questionScores: number[];
  finalScore: number;
  praiseComment1: string;
  praiseComment2: string;
}

export interface FinalTestGradingResponse {
  submittedAt: string;
  submittedAtKst: string;
  studentName: string;
  studentId: string;
  department: string;
  score: number;
  maxScore: number;
  pointsPerQuestion: number;
  correctCount: number;
  totalQuestions: number;
  questionScores: number[];
  praiseComment1: string;
  praiseComment2: string;
  results: GradedQuestionResult[];
  sheetSaved: boolean;
  notice: string;
}
