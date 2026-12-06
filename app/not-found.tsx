import Link from "next/link";
import { LearningShell } from "@/components/layout/LearningShell";

export default function NotFound() {
  return (
    <LearningShell>
      <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <span className="inline-block rounded-md border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
          404
        </span>
        <h1 className="mt-4 text-2xl font-bold text-blue-950">
          요청하신 학습 페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          주소가 올바른지 확인하거나 왼쪽 학습 목차에서 챕터를 선택해 주세요.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="inline-flex items-center rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-900"
          >
            학습 개요로 돌아가기
          </Link>
        </div>
      </div>
    </LearningShell>
  );
}

