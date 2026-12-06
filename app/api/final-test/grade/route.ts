import {
  gradeFinalTestSubmission,
  validateFinalTestPayload,
} from "@/lib/final-test-grading";
import { saveResultToGoogleSheets } from "@/lib/sheets-sync";

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return Response.json(
      {
        error: "요청 본문을 읽을 수 없습니다. 입력 내용을 다시 확인해 주세요.",
        missingFields: [],
        sheetSaved: false,
      },
      { status: 400 }
    );
  }

  const validation = validateFinalTestPayload(payload);
  if (!validation.ok) {
    return Response.json(
      {
        error: validation.error,
        missingFields: validation.missingFields,
        sheetSaved: false,
      },
      { status: 400 }
    );
  }

  const graded = gradeFinalTestSubmission(validation);
  const saveOutcome = await saveResultToGoogleSheets({
    name: validation.studentName,
    studentId: validation.studentId,
    correctAnswers: graded.correctAnswersOneBased,
    selectedAnswers: graded.selectedAnswersOneBased,
    finalScore: graded.response.score,
  });

  if (!saveOutcome.ok) {
    return Response.json(
      {
        error: saveOutcome.message,
        sheetSaved: false,
      },
      { status: saveOutcome.statusCode }
    );
  }

  return Response.json(graded.response, { status: 200 });
}
