import { language as bashLanguage } from "@twinkleplop/bash";
import { language as cssLanguage } from "@twinkleplop/css";
import { language as javascriptLanguage } from "@twinkleplop/javascript";
import { language as jsonLanguage } from "@twinkleplop/json";
import { language as tsxLanguage } from "@twinkleplop/tsx";
import { language as typescriptLanguage } from "@twinkleplop/typescript";

type Highlighter = (code: string, options?: { class_name?: string }) => string;

const bash = bashLanguage();
const css = cssLanguage();
const javascript = javascriptLanguage();
const json = jsonLanguage();
const tsx = tsxLanguage();
const typescript = typescriptLanguage();

const HIGHLIGHTERS: Record<string, Highlighter> = {
  bash,
  sh: bash,
  shell: bash,
  zsh: bash,
  css,
  js: javascript,
  javascript,
  mjs: javascript,
  cjs: javascript,
  json,
  jsx: tsx,
  tsx,
  ts: typescript,
  typescript,
};

export function highlightCode(code: string, language?: string, className?: string): string | null {
  if (!language) {
    return null;
  }

  const highlighter = HIGHLIGHTERS[language.trim().toLowerCase()];
  if (!highlighter) {
    return null;
  }

  return highlighter(code, className ? { class_name: className } : undefined);
}
