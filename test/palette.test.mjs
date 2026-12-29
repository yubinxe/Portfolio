/* V53 — 화이트 · 네이비 두 색. 골드 · 크림 · 갈색이 스타일에 다시 들어오면 실패한다. */
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";

const STATUS = new Set(["E9B949"]); // 화면 도판의 창 단추(노랑)
const warm = (r, g, b) => {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
  if (mx !== r || mx - mn < 5) return false;
  const h = 60 * ((g - b) / (mx - mn));
  return h >= 16 && h <= 70;
};

test("스타일에 골드 · 크림 · 갈색이 없다", () => {
  const bad = [];
  for (const f of readdirSync(".").filter((n) => n.endsWith(".css")).concat("story.js", "bgm.js", "mode.js", "i18n.js", "city.js")) {
    const s = readFileSync(f, "utf8");
    for (const m of s.matchAll(/#([0-9a-fA-F]{6})(?![0-9a-zA-Z])/g)) {
      const n = parseInt(m[1], 16);
      if (!STATUS.has(m[1].toUpperCase()) && warm(n >> 16, (n >> 8) & 255, n & 255)) bad.push(f + " " + m[0]);
    }
    for (const m of s.matchAll(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/g)) {
      const c = [+m[1], +m[2], +m[3]];
      if (warm(...c)) bad.push(f + " " + m[0]);
    }
  }
  assert.deepEqual(bad, []);
});
