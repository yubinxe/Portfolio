// V21 간결 모드(brief.html) · 랜딩 여섯 분야(#hub) — 같은 분야 · 같은 순서, 사실 · 영문 · 전환
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync("brief.html", "utf8"), jsx = readFileSync("sections.jsx", "utf8"), mode = readFileSync("mode.js", "utf8");
const en = JSON.parse(readFileSync("i18n/en.json", "utf8"));
test("i18n.js 가 head 맨 앞 · mode.js · brief.css", () => {
  assert.match(html.slice(html.indexOf("<head>"), html.indexOf("</head>")).replace(/<meta charset[^>]*>/, ""), /^<head>\s*<script src="i18n\.js\?v=\d+"><\/script>/);
  assert.match(html, /mode\.js\?v=\d+/); assert.match(html, /brief\.css\?v=\d+/);
});
test("여섯 분야 — brief 의 이름 · 순서, 랜딩에는 없음", () => {
  const br = [...html.matchAll(/<span class="bf-n">\d\d<\/span><h3>([^<]+)<\/h3>/g)].map((m) => m[1]);
  assert.deepEqual(br, ["법률 AI 전환", "부동산 AI", "정책 참여", "실무 사례", "현장 기록 · 보도", "아뜰리에 AX"]);
  /* V44: 랜딩의 여섯 분야는 요약과 겹쳐 삭제 · 소식은 제3자 검증만(개인 SNS 금지) */
  assert.ok(!/const HUB = \[/.test(jsx)); assert.doesNotMatch(jsx.slice(jsx.indexOf("const PRESS = ["), jsx.indexOf("const EXEC = {")) + html, /맞팔|인스타그램|리그램/);
});
test("수치는 사이트 기존 값 · 생년 · 연락처 없음", () => {
  assert.match(html, /<b>16<\/b>건/); assert.match(html, /<b>3<\/b>종/);
  assert.doesNotMatch(html, /2004|010-|@gmail/);
});
test("전환 — 양쪽 단추 · 움직임 줄이기 · polish 막 이어받기", () => {
  assert.match(html, /data-mode-go="full"/); assert.match(jsx, /data-mode-go="brief"/);
  assert.match(mode, /prefers-reduced-motion/); assert.match(mode, /yk\.pl\.t/);
});
test("brief 의 한국어는 모두 영문 사전에", () => {
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const norm = (s) => s.replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  const miss = [];
  for (const m of body.matchAll(/>([^<>]+)</g)) { const s = norm(m[1]); if (/[가-힣]/.test(s) && !(s in en)) miss.push(s); }
  assert.deepEqual(miss.filter((s) => s !== "김유빈" && !/^→$/.test(s)), []);
});
