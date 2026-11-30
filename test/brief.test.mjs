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
test("여섯 분야 — 랜딩 HUB 와 brief 가 같은 이름 · 같은 순서", () => {
  const hub = [...jsx.slice(jsx.indexOf("const HUB = ["), jsx.indexOf("function CategoryHub")).matchAll(/t: "([^"]+)"/g)].map((m) => m[1]);
  const br = [...html.matchAll(/<span class="bf-n">\d\d<\/span><h3>([^<]+)<\/h3>/g)].map((m) => m[1]);
  assert.equal(hub.length, 6); assert.deepEqual(br, hub);
});
test("수치는 사이트 기존 값 · 생년 · 연락처 없음", () => {
  assert.match(html, /<b>77<\/b>장/); assert.match(html, /<b>3<\/b>종/);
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
