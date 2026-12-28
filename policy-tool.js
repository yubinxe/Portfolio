/* policy-tool.js — 정책 제안 〈동네주민 문화UP〉 최종 정책보고서의 기준을 그대로 옮긴 판정 도구(policy.html).
 * 계산은 모두 화면 안에서만 한다(저장 · 전송 없음). 숫자의 근거는 docs/content-matrix.md V51 */
(function (root, make) {
  var api = make();
  if (typeof module === "object" && module.exports) module.exports = api; else { root.YKPolicy = api; api.mount(document); }
})(typeof self !== "undefined" ? self : this, function () {
  var RULE = { age: 30, spare: 100, first: 40, access: 15, base: 2.4, budget: 560000000, runs: 288 };
  /* 다섯 기준 — 각각 pass | wait | fail */
  function check(v, year) {
    var age = year - v.built, spare = v.cap - v.far;
    return { age: age, spare: spare, items: [
      age >= RULE.age ? "pass" : "fail",
      spare >= RULE.spare ? "pass" : "fail",
      v.safe === "yes" ? "pass" : v.safe === "no" ? "fail" : "wait",
      v.gap === "yes" ? "pass" : "fail",
      v.need === "yes" ? "pass" : v.need === "no" ? "fail" : "wait",
    ] };
  }
  function verdict(items) {
    if (items.indexOf("fail") >= 0) return "stay";
    return items.indexOf("wait") >= 0 ? "wait" : "go";
  }
  function gate(first, access) { return first >= RULE.first && access >= RULE.access; }
  function cost(sites, times) { var n = sites * times; return { runs: n, won: Math.round(RULE.budget / RULE.runs * n) }; }
  function money(won, en) { if (en) return ["KRW " + Math.round(won / 1e6).toLocaleString("en-US"), " million"]; return won >= 1e8 ? [(won / 1e8).toFixed(1), "억 원"] : [String(Math.round(won / 1e4).toLocaleString("ko-KR")), "만 원"]; }

  var CRIT = ["준공 30년 이상", "잔여 용적률 100%p 이상", "구조안전진단 통과", "걸어갈 공연장 · 도서관이 없음", "밤 · 주말 주민 수요 확인"];
  var WORD = { pass: "충족", wait: "확인 필요", fail: "미충족" };
  var OUT = {
    go: ["1호 선도사업 후보입니다", "다섯 기준을 모두 채웠습니다. 밤과 주말 개방으로 6개월간 수요를 검증한 뒤, 외부평가를 통과하면 두 개 층을 올립니다."],
    wait: ["밤과 주말부터 엽니다", "아직 확인할 것이 남았습니다. 공사 없이 문을 먼저 열어 수요를 재고, 그동안 구조안전진단을 마칩니다."],
    stay: ["층은 올리지 않습니다", "한 가지라도 어긋나면 증축하지 않습니다. 필요한 곳이라면 야간 개방과 무장애 리모델링만 검토합니다."],
  };
  var GATE = { yes: ["2028년 증축에 착공합니다", "두 기준을 모두 넘었습니다."], no: ["여기서 멈춥니다", "하나라도 못 미치면 추가 예산 없이 사업을 끝냅니다."] };

  function mount(D) {
    var tool = D.getElementById("pt-form"); if (!tool) return;
    var year = new Date().getFullYear(), $ = function (id) { return D.getElementById(id); };
    var set = function (id, t) { var n = $(id); if (n && n.textContent !== t) n.textContent = t; };
    var radio = function (n) { var c = tool.querySelector('input[name="' + n + '"]:checked'); return c ? c.value : ""; };
    var now = {};
    function read() { return { built: +$("pt-built").value, far: +$("pt-far").value, cap: +$("pt-cap").value, safe: radio("safe"), gap: radio("gap"), need: radio("need") }; }
    function site() {
      var v = read(), r = check(v, year), s = verdict(r.items);
      now.v = v; now.r = r; now.s = s;
      set("pt-built-o", String(v.built)); set("pt-far-o", v.far + "%"); set("pt-spare", r.spare + "%p");
      var max = Math.max(v.cap, v.far);
      $("pt-bar").style.setProperty("--used", (v.far / max * 100) + "%");
      $("pt-bar").style.setProperty("--cap", (v.cap / max * 100) + "%");
      r.items.forEach(function (x, i) { var li = $("pt-c" + i); li.setAttribute("data-s", x); li.lastElementChild.textContent = WORD[x]; });
      $("pt-scene").setAttribute("data-s", s); $("pt-out").setAttribute("data-s", s);
      set("pt-t", OUT[s][0]); set("pt-live", OUT[s][0]); set("pt-d", OUT[s][1]);
    }
    function sim() {
      var a = +$("pg-first").value, b = +$("pg-access").value, ok = gate(a, b), c = cost(+$("pg-sites").value, +$("pg-times").value), m = money(c.won, D.documentElement.lang === "en");
      now.g = { a: a, b: b, ok: ok, c: c, m: m, sites: +$("pg-sites").value, times: +$("pg-times").value };
      set("pg-first-o", a + "%"); set("pg-access-o", b + "%"); set("pg-sites-o", String(now.g.sites)); set("pg-times-o", String(now.g.times));
      set("pg-runs", c.runs.toLocaleString("ko-KR")); set("pg-won", m[0]); set("pg-unit", m[1]);
      $("pg-out").setAttribute("data-s", ok ? "go" : "stay"); var o = GATE[ok ? "yes" : "no"]; set("pg-t", o[0]); set("pg-d", o[1]);
    }
    function memo() {
      var en = D.documentElement.lang === "en", dict = (typeof window !== "undefined" && window.YK_EN) || {}, t = function (s) { return en ? dict[s] || s : s; };
      var g = now.g, L = ["[" + t("동주민센터 야간 개방 · 증축 검토") + "]", t("판정") + ": " + t(OUT[now.s][0])];
      now.r.items.forEach(function (x, i) { L.push("- " + t(CRIT[i]) + ": " + t(WORD[x]) + (i === 0 ? " (" + now.v.built + ")" : i === 1 ? " (" + now.r.spare + "%p)" : "")); });
      L.push(t("시범 규모") + ": " + g.c.runs + t("회 개방") + " · " + t("약") + " " + g.m[0] + t(g.m[1]));
      L.push(t("평가 결과") + ": " + t("생애 첫 문화 참여") + " " + g.a + "% · " + t("장애인 문화참여율") + " " + g.b + "% → " + t(GATE[g.ok ? "yes" : "no"][0]));
      L.push(t("근거: 김유빈 정책 제안 〈동네주민 문화UP〉 · 입력값은 가정") + " · https://yubinkim-portfolio.vercel.app/policy");
      return L.join("\n");
    }
    tool.addEventListener("input", site); $("pg-form").addEventListener("input", sim);
    [tool, $("pg-form")].forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); }); });
    var copy = $("pt-copy"), timer;
    copy.addEventListener("click", function () {
      var txt = memo(), say = function (ok) { set("pt-copied", ok ? "복사했습니다. 메모장이나 메신저에 붙여 넣으세요." : "복사하지 못했습니다. 아래 글을 직접 선택해 주세요."); $("pt-memo").hidden = ok; if (!ok) $("pt-memo").textContent = txt; clearTimeout(timer); if (ok) timer = setTimeout(function () { set("pt-copied", ""); }, 5000); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { say(true); }, function () { say(false); }); else say(false);
    });
    [].forEach.call(D.querySelectorAll("[data-print]"), function (b) { b.addEventListener("click", function () { window.print(); }); });
    site(); sim();
  }
  return { RULE: RULE, check: check, verdict: verdict, gate: gate, cost: cost, money: money, CRIT: CRIT, WORD: WORD, OUT: OUT, GATE: GATE, mount: mount };
});
