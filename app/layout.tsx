import type { Metadata } from "next";
import { JetBrains_Mono, Noto_Sans_KR } from "next/font/google";
import { ProgressProvider } from "@/components/providers/ProgressProvider";
import "./globals.css";

const notoSansKr = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-kr",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Function Lab | 눈으로 이해하고, 직접 실행하는 파이썬 함수",
  description:
    "파이썬을 처음 배우는 학생도 함수의 개념과 작동 원리를 쉽게 이해할 수 있는 인터랙티브 코딩 교육 플랫폼",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${notoSansKr.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full bg-white text-slate-900 antialiased">
        <ProgressProvider>{children}</ProgressProvider>
      </body>
    </html>
  );
}
