// V51 정책 한 장(policy.html) — 보고서의 기준 그대로 판정 · 영문 사전 · 개인정보
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
const P = createRequire(import.meta.url)("../policy-tool.js");
const html = readFileSync("policy.html", "utf8"), en = JSON.parse(readFileSync("i18n/en.json", "utf8"));
const ok = { built: 1994, far: 130, cap: 250, safe: "yes", gap: "yes", need: "yes" };
const v = (o) => P.verdict(P.check({ ...ok, ...o }, 2026).items);
test("다섯 기준 — 모두 채우면 후보, 모르면 먼저 개방, 하나라도 어긋나면 증축 안 함", () => {
  assert.equal(v({}), "go");
  assert.equal(v({ built: 1996 }), "go"); assert.equal(v({ built: 1997 }), "stay");
  assert.equal(v({ far: 150 }), "go"); assert.equal(v({ far: 155 }), "stay");
  assert.equal(v({ safe: "wait" }), "wait"); assert.equal(v({ need: "wait" }), "wait");
  assert.equal(v({ safe: "no", need: "wait" }), "stay"); assert.equal(v({ gap: "no" }), "stay"); assert.equal(v({ need: "no" }), "stay");
});
test("일몰 기준 40% · 15% 는 둘 다, 예산은 288회 = 5억 6천만 원", () => {
  assert.equal(P.gate(40, 15), true); assert.equal(P.gate(39, 30), false); assert.equal(P.gate(80, 14.9), false);
  assert.deepEqual(P.cost(24, 12), { runs: 288, won: 560000000 });
  assert.deepEqual(P.money(560000000), ["5.6", "억 원"]); assert.equal(P.money(P.cost(1, 1).won)[0], "194");
});
test("화면의 첫 값 = 도구의 판정", () => {
  const s = P.verdict(P.check({ ...ok, safe: "wait", need: "wait" }, 2026).items);
  assert.ok(html.includes(P.OUT[s][0])); for (const c of P.CRIT) assert.ok(html.includes(c), c);
});
test("한국어는 모두 영문 사전에 · 지원 사실 · 연락처 · 생년 없음", () => {
  const body = html.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<!--[\s\S]*?-->/g, "");
  const need = [...body.matchAll(/>([^<>]+)</g)].map((m) => m[1].replace(/\s+/g, " ").trim()).filter((s) => /[가-힣]/.test(s) && s !== "김유빈");
  for (const x of [P.OUT.go, P.OUT.wait, P.OUT.stay, P.GATE.yes, P.GATE.no]) need.push(...x);
  need.push(...Object.values(P.WORD));
  assert.deepEqual(need.filter((s) => !(s in en)), []);
  assert.doesNotMatch(html, /의원실|당적|당원|인턴|2004|010-|@gmail/);
});
