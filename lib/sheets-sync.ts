import type { AppsScriptSubmitPayload } from "@/types/final-test";

export interface SheetsSaveResult {
  ok: boolean;
  statusCode: number;
  message: string;
}

interface AppsScriptResponseBody {
  result?: unknown;
  score?: unknown;
}

function isValidChoiceArray(values: number[]): boolean {
  return (
    Array.isArray(values) &&
    values.length === 5 &&
    values.every((v) => Number.isInteger(v) && v >= 1 && v <= 4)
  );
}

/**
 * 서버 전용 Google Apps Script 연동 함수
 * SHEET_URL과 WRITE_KEY는 서버 환경변수에서만 읽으며 응답이나 로그에 노출하지 않습니다.
 */
export async function saveResultToGoogleSheets(params: {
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
}): Promise<SheetsSaveResult> {
  const sheetUrl = process.env.SHEET_URL?.trim();
  const writeKey = process.env.WRITE_KEY?.trim();

  if (!sheetUrl || !writeKey) {
    return {
      ok: false,
      statusCode: 500,
      message:
        "Google Sheets 저장 설정이 완료되지 않았습니다. 관리자에게 문의해 주세요.",
    };
  }

  if (
    !isValidChoiceArray(params.correctAnswers) ||
    !isValidChoiceArray(params.selectedAnswers)
  ) {
    return {
      ok: false,
      statusCode: 400,
      message: "답안 데이터 형식이 올바르지 않아 저장할 수 없습니다.",
    };
  }

  const payload: AppsScriptSubmitPayload = {
    writeKey,
    submittedAt: params.submittedAt,
    name: params.name,
    studentId: String(params.studentId),
    department: params.department,
    correctAnswers: params.correctAnswers,
    selectedAnswers: params.selectedAnswers,
    questionScores: params.questionScores,
    finalScore: params.finalScore,
    praiseComment1: params.praiseComment1,
    praiseComment2: params.praiseComment2,
  };

  try {
    const response = await fetch(sheetUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      return {
        ok: false,
        statusCode: 502,
        message:
          "Google Sheets 저장 요청이 정상 응답을 받지 못했습니다. 잠시 후 다시 시도해 주세요.",
      };
    }

    let data: AppsScriptResponseBody;
    try {
      data = (await response.json()) as AppsScriptResponseBody;
    } catch {
      return {
        ok: false,
        statusCode: 502,
        message:
          "Google Sheets 응답을 확인할 수 없습니다. 잠시 후 다시 시도해 주세요.",
      };
    }

    if (
      data?.result !== "ok" ||
      typeof data?.score !== "number" ||
      data.score !== params.finalScore
    ) {
      return {
        ok: false,
        statusCode: 502,
        message:
          "Google Sheets 저장 검증에 실패했습니다. 다시 시도해 주세요.",
      };
    }

    return {
      ok: true,
      statusCode: 200,
      message: "평가 결과가 Google Sheets에 저장되었습니다.",
    };
  } catch {
    return {
      ok: false,
      statusCode: 502,
      message:
        "Google Sheets 서버와 연결하지 못했습니다. 네트워크 상태를 확인한 뒤 다시 시도해 주세요.",
    };
  }
}

