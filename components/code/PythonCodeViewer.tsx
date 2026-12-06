"use client";

import { Fragment, useState } from "react";
import { CopyIcon } from "@/components/icons/LabIcons";

interface Token {
  text: string;
  className: string;
}

const PYTHON_KEYWORDS = new Set([
  "def",
  "return",
  "if",
  "elif",
  "else",
  "for",
  "while",
  "in",
  "and",
  "or",
  "not",
  "True",
  "False",
  "None",
  "import",
  "from",
  "as",
  "pass",
]);

const PYTHON_BUILTINS = new Set(["print", "len", "sum", "range", "type", "int", "str"]);

function tokenizePythonLine(line: string): Token[] {
  const tokens: Token[] = [];
  let index = 0;
  let expectFunctionName = false;

  while (index < line.length) {
    const ch = line[index];

    // 주석
    if (ch === "#") {
      tokens.push({
        text: line.slice(index),
        className: "text-slate-400 italic",
      });
      break;
    }

    // f-string 접두사
    if ((ch === "f" || ch === "F") && (line[index + 1] === '"' || line[index + 1] === "'")) {
      const quote = line[index + 1];
      let end = index + 2;
      while (end < line.length && line[end] !== quote) {
        if (line[end] === "\\" && end + 1 < line.length) {
          end += 2;
        } else {
          end += 1;
        }
      }
      if (end < line.length) end += 1;
      tokens.push({
        text: line.slice(index, end),
        className: "text-emerald-300",
      });
      index = end;
      expectFunctionName = false;
      continue;
    }

    // 문자열
    if (ch === '"' || ch === "'") {
      const quote = ch;
      let end = index + 1;
      while (end < line.length && line[end] !== quote) {
        if (line[end] === "\\" && end + 1 < line.length) {
          end += 2;
        } else {
          end += 1;
        }
      }
      if (end < line.length) end += 1;
      tokens.push({
        text: line.slice(index, end),
        className: "text-emerald-300",
      });
      index = end;
      expectFunctionName = false;
      continue;
    }

    // 공백
    if (/\s/.test(ch)) {
      let end = index + 1;
      while (end < line.length && /\s/.test(line[end])) {
        end += 1;
      }
      tokens.push({
        text: line.slice(index, end),
        className: "",
      });
      index = end;
      continue;
    }

    // 숫자
    if (/[0-9]/.test(ch)) {
      let end = index + 1;
      while (end < line.length && /[0-9.]/.test(line[end])) {
        end += 1;
      }
      tokens.push({
        text: line.slice(index, end),
        className: "text-amber-300",
      });
      index = end;
      expectFunctionName = false;
      continue;
    }

    // 식별자 / 키워드 / 내장 함수
    if (/[A-Za-z_]/.test(ch)) {
      let end = index + 1;
      while (end < line.length && /[A-Za-z0-9_]/.test(line[end])) {
        end += 1;
      }
      const word = line.slice(index, end);

      if (PYTHON_KEYWORDS.has(word)) {
        tokens.push({
          text: word,
          className: "text-sky-300 font-semibold",
        });
        expectFunctionName = word === "def";
      } else if (expectFunctionName) {
        tokens.push({
          text: word,
          className: "text-blue-200 font-semibold",
        });
        expectFunctionName = false;
      } else if (PYTHON_BUILTINS.has(word)) {
        tokens.push({
          text: word,
          className: "text-cyan-300",
        });
      } else if (line[end] === "(") {
        tokens.push({
          text: word,
          className: "text-blue-200",
        });
      } else {
        tokens.push({
          text: word,
          className: "text-slate-100",
        });
      }

      index = end;
      continue;
    }

    // 연산자 및 구분자
    tokens.push({
      text: ch,
      className: "text-slate-300",
    });
    index += 1;
    expectFunctionName = false;
  }

  return tokens;
}

interface PythonCodeViewerProps {
  filename: string;
  code: string;
  activeLine?: number | null;
  lineAnnotation?: string;
}

export function PythonCodeViewer({
  filename,
  code,
  activeLine = null,
  lineAnnotation,
}: PythonCodeViewerProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.split("\n");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
      <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-blue-400" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-slate-200">
            {filename}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 rounded border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-blue-500 hover:text-white"
        >
          <CopyIcon className="h-3.5 w-3.5" />
          <span>{copied ? "복사됨" : "코드 복사"}</span>
        </button>
      </div>

      <div className="overflow-x-auto py-3">
        <div className="min-w-fit font-mono text-xs leading-6 sm:text-[13px]">
          {lines.map((line, index) => {
            const lineNumber = index + 1;
            const isActive = activeLine === lineNumber;
            const tokens = tokenizePythonLine(line);

            return (
              <div
                key={`${filename}-line-${lineNumber}`}
                className={`flex items-center justify-between gap-4 border-l-[3px] px-4 py-0.5 transition-colors ${
                  isActive
                    ? "border-blue-400 bg-blue-500/20"
                    : "border-transparent hover:bg-slate-900/60"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className={`w-5 shrink-0 select-none text-right text-xs ${
                      isActive ? "font-bold text-blue-300" : "text-slate-500"
                    }`}
                  >
                    {lineNumber}
                  </span>
                  <span className="whitespace-pre">
                    {tokens.length > 0 ? (
                      tokens.map((token, tokenIdx) => (
                        <Fragment key={tokenIdx}>
                          <span className={token.className}>{token.text}</span>
                        </Fragment>
                      ))
                    ) : (
                      <span> </span>
                    )}
                  </span>
                </div>

                {isActive && (
                  <span className="shrink-0 rounded bg-blue-600 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-white">
                    {lineAnnotation ?? "실행 중"}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

