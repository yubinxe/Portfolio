/* 자동 생성 파일 — 수정하지 마세요. 원본: sections.jsx · 갱신: npm run build */
function _extends() {return _extends = Object.assign ? Object.assign.bind() : function (n) {for (var e = 1; e < arguments.length; e++) {var t = arguments[e];for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);}return n;}, _extends.apply(null, arguments);} /* sections.jsx — all portfolio sections → window */

/* ---------- scroll reveal hook ---------- */
/* ============================================================ 반응형 이미지
 * AVIF → WebP → 원본 JPEG 순으로 브라우저가 고른다. 3배율 폰에서도 원본 대신 AVIF 가 선택된다.
 * 폭 목록은 scripts/build-images.mjs 산출물과 일치해야 한다(test/images.test.mjs 가 검증). */
const OPT = {
  "hero-gangnam": [480, 800, 1200, 1600], "footer-seoul": [480, 800, 1200, 1600],
  "profile-yubin": [480, 800, 896], "profile-main": [480, 800, 1086], "ssafy-presentation": [480, 800, 1016],
  "youth-day-yonhap": [480, 800, 860], "youth-day-selfie": [480, 800, 1200], "youth-day-mbc-02": [480, 800, 1200],
  "youth-day-venue": [480, 800, 1200], "youth-day-dialogue": [480, 800, 900],
  "moef-group": [480, 800, 1200, 1600], "moef-nameplate": [480, 675], "moef-tour": [480, 800, 1200, 1600], "moef-talk": [480, 800, 1200, 1600],
  "dyl-assembly": [480, 800, 1200], "dyl-entrance": [480, 675], "dyl-library": [480, 800, 1200], "dyl-lecture": [480, 800, 1200], "dyl-qa": [480, 800, 1200],
  "rei-day": [480, 800, 1200, 1600],
  "rei-day-booth": [480, 800, 1200], "rei-day-seminar": [480, 800, 1200],
  "dyl-1114-group": [480, 800, 1200, 1600], "dyl-1114-group2": [480, 800, 1200, 1600], "dyl-1114-qa": [480, 800, 1200, 1600], "dyl-1114-qa2": [480, 800, 1200, 1600], "dyl-1114-selfie": [480, 800, 1200, 1600],
  "fw-gwanghwamun": [480, 800, 1200, 1280], "fw-street": [480, 800, 1200, 1280], "fw-map": [480, 800, 1200, 1280], "fw-phone": [480, 800, 1200, 1280]
};
function Pic({ name, fallback, sizes, alt = "", className, ...img }) {
  const set = (ext) => OPT[name].map((w) => `images/opt/${name}-${w}.${ext} ${w}w`).join(", ");
  return (/*#__PURE__*/
    React.createElement("picture", { className: "pic" }, /*#__PURE__*/
    React.createElement("source", { type: "image/avif", srcSet: set("avif"), sizes: sizes }), /*#__PURE__*/
    React.createElement("source", { type: "image/webp", srcSet: set("webp"), sizes: sizes }), /*#__PURE__*/
    React.createElement("img", _extends({ src: fallback, sizes: sizes, alt: alt, className: className, decoding: "async" }, img))
    ));

}

function useReveal() {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {if (e.isIntersecting) {e.target.classList.add("in");io.unobserve(e.target);}}),
      { threshold: 0.12 }
    );
    el.querySelectorAll(".reveal").forEach((n) => io.observe(el === n ? n : n));
    if (el.classList.contains("reveal")) io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/* ============================================================ NAV */
function AdminNavBtn() {
  const [unlocked, setUnlocked] = React.useState(false);
  React.useEffect(() => {
    const sync = () => setUnlocked(!!(window.ykAdmin && window.ykAdmin.isUnlocked()));
    sync();
    const tid = setTimeout(sync, 120);
    window.addEventListener("yk:admin-change", sync);
    window.addEventListener("load", sync);
    return () => {clearTimeout(tid);window.removeEventListener("yk:admin-change", sync);window.removeEventListener("load", sync);};
  }, []);
  return (/*#__PURE__*/
    React.createElement("button", {
      type: "button",
      className: "hnav__admin font-sans" + (unlocked ? " is-open" : ""),
      "aria-label": unlocked ? "Admin 실무 금고 — 해금됨" : "Admin 로그인",
      onClick: () => window.ykAdmin && window.ykAdmin.open(),
      title: unlocked ? "Admin 실무 금고 해금됨 (클릭해 열기)" : "Admin 로그인 (PIN / ID·PW)" }, /*#__PURE__*/

    React.createElement("svg", { className: "hnav__lock", viewBox: "0 0 14 14", "aria-hidden": "true", focusable: "false" }, /*#__PURE__*/React.createElement("rect", { x: "2.5", y: "6.2", width: "9", height: "6.3", rx: "1", fill: "none", stroke: "currentColor", strokeWidth: "1.2" }), /*#__PURE__*/React.createElement("path", { d: unlocked ? "M4.6 6.2V4.4a2.4 2.4 0 0 1 4.6-1" : "M4.6 6.2V4.4a2.4 2.4 0 0 1 4.8 0v1.8", fill: "none", stroke: "currentColor", strokeWidth: "1.2", strokeLinecap: "round" })), /*#__PURE__*/
    React.createElement("i", { "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("span", { className: "hnav__admin-t" }, unlocked ? "관리 · 해금" : "관리")
    ));

}
function Nav() {
  const [solid, setSolid] = React.useState(false);
  const { playing } = useIx();
  React.useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const links = [
  ["대표 케이스", "#casebook"], ["정책", "#policy"], ["부동산 AI", "#signature"], ["소개", "#about"], ["실무 사례", "#cases"], ["법률 AI 전환", "#ax-desk"], ["이력", "#trajectory"],
  ["강의", "#lectures"], ["갤러리", "gallery.html"], ["경력 상세", "career.html"]];

  return (/*#__PURE__*/
    React.createElement("header", { className: "hnav" + (solid ? " is-solid" : ""), style: {
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50
      } }, /*#__PURE__*/
    React.createElement("div", { className: "wrap hnav__wrap" }, /*#__PURE__*/
    React.createElement("a", { href: "#top", className: "hnav__brand" }, /*#__PURE__*/
    React.createElement("img", { src: "images/favicon.svg?v=4", alt: "YK \u2014 \uAE40\uC720\uBE48 CI", width: "32", height: "32", style: { display: "block" } }), /*#__PURE__*/
    React.createElement("span", { className: "hnav__name" }, /*#__PURE__*/
    React.createElement("b", { className: "font-serif" }, "Yubin Kim"), /*#__PURE__*/
    React.createElement("small", null, "AI Strategy & Consulting")
    )
    ), /*#__PURE__*/
    React.createElement("nav", { "aria-label": "\uC8FC\uC694 \uBA54\uB274", className: "font-sans hnav__nav" }, /*#__PURE__*/
    React.createElement("div", { className: "nav-desktop" },
    links.map(([t, h]) => /*#__PURE__*/React.createElement("a", { key: t, className: "navlink", href: h }, t))
    ), /*#__PURE__*/

    React.createElement("div", { className: "hnav__actions" }, /*#__PURE__*/
    React.createElement("span", { className: "hnav__util" }),
    playing ? /*#__PURE__*/React.createElement(IxSwitch, { className: "hnav__ix" }) : /*#__PURE__*/React.createElement(AdminNavBtn, null), /*#__PURE__*/
    React.createElement("span", { className: "hnav__cta" }, /*#__PURE__*/
    React.createElement("a", { href: "resume.html", className: "hnav__cv", lang: "fr" }, "R\xE9sum\xE9"), /*#__PURE__*/
    React.createElement("a", { href: "#contact", className: "btn hnav__contact" }, "\uC5F0\uB77D\uD558\uAE30 ", /*#__PURE__*/
    React.createElement(ArrowUpRight, { size: 14 })
    )
    ), /*#__PURE__*/
    React.createElement("button", { type: "button", className: "mnav-btn", "data-mnav-toggle": "", "aria-expanded": "false", "aria-controls": "mnav" }, /*#__PURE__*/
    React.createElement("span", { className: "mnav-btn__bars", "aria-hidden": "true" }), "\uBA54\uB274"
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement(IxNotice, null)
    ));

}

/* ============================================================ INTRO — ALPHA SHEEP · The First Move (V7.1 · 시간 기반 재생)
 * 사진형 첫 화면(HeroClassic) 앞의 오프닝 타이틀. 2027 → TREND KOREA 2027 → 키워드 → ALPHA SHEEP → 선언 → 김유빈.
 * V7.1 — 장면을 스크롤 진행도(--cp)에 묶지 않는다. 스크롤 길이 520vh 대신 화면 고정 막(position:fixed) 위에서
 *   시간 기반 재생기(requestAnimationFrame) 하나가 --t(초)를 쓰고, intro.css 가 장면마다 transform · opacity 로 계산한다.
 *   휠 · 트랙패드 · 스와이프 · 방향키는 ‘더 빨리 보고 싶다’는 의사로만 해석해 장면 사이 전환만 잠깐 1.6배로 당긴다 —
 *   입력이 아무리 커도 장면을 건너뛰지 않고, 문장이 다 보이는 정지 구간 · 이름 장면은 가속하지 않아 최소 노출 시간이 보장된다.
 *   재생 중에만 배경 스크롤을 잠그고(html.ix-lock), 끝 · 건너뛰기 · 페이지 이탈 · 오류 · 안전 시간 초과 때 즉시 푼다.
 * 켜짐/꺼짐은 index.html <head> 의 짧은 스크립트가 첫 그리기 전에 정한다(html.ix-on / ix-off) — 레이아웃 흔들림 없음.
 *   ix-on 이 없으면(JS 없음 · 움직임 줄이기) 고정 없이 여섯 문장을 짧은 정적 화면으로 보여 준다. 깊은 링크(#)는 바로 본문.
 * ‘바로 본문 보기’는 #manifesto 로 가는 평범한 링크라 React 가 실패해도 동작한다. ‘인트로 끄기’는 이 브라우저(localStorage)에만 기억 — 쿠키 · 추적 없음.
 * 슬로건 ALPHA SHEEP 은 《트렌드 코리아 2027》(김난도 외)의 2027년 슬로건 — ‘무리에서 벗어난 양이 되다’는 개인적 재해석이며 도서와 제휴 관계가 없다. */
/* 인트로 제어 — 두 상태를 나눈다.
 *  선호(pref): localStorage yk.intro("off"면 꺼짐, 없으면 켜짐) — 다음 방문에 재생할지. 기존 방문자 값 그대로.
 *  재생(playing): 지금 화면에 인트로 장면이 있는지 — html.ix-off 가 없으면 재생 중. 이번 탭에서만 건너뛰기는 sessionStorage yk.intro.s
 * 선호를 켜는 것만으로는 스크롤하지 않는다(지금 보던 자리 유지). 맨 위로 가서 다시 재생하는 것은 replay() 뿐이다.
 * 인트로 안 스위치 · 상단 메뉴 스위치 · 모바일 메뉴 스위치는 같은 상태를 쓴다(ix:change 이벤트) */
const IX_KEY = "yk.intro",IX_SESSION = "yk.intro.s";
const ixCalm = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
const ixPref = () => {try {return localStorage.getItem(IX_KEY) !== "off";} catch (e) {return true;}};
const ixPlaying = () => !document.documentElement.classList.contains("ix-off");
const ixEmit = (msg, offerReplay) => window.dispatchEvent(new CustomEvent("ix:change", { detail: { msg: msg || "", replay: !!offerReplay } }));
/* 인트로를 걷어 내도 지금 보던 섹션이 화면에서 튀지 않게 — 기준 섹션의 위치를 지킨다 */
function ixKeepPlace(change) {
  const secs = Array.prototype.filter.call(document.querySelectorAll("#root section[id]"), (x) => x.id !== "intro");
  const a = secs.find((x) => x.getBoundingClientRect().bottom > 90),before = a ? a.getBoundingClientRect().top : 0;
  change();
  window.dispatchEvent(new Event("cine:scan"));
  if (a) {const d = a.getBoundingClientRect().top - before;if (Math.abs(d) > 1) window.scrollBy({ top: d, left: 0, behavior: "instant" });}
}
function ixHide() {
  if (window.__ixStop && window.__ixStop(true)) return; /* 재생 중이면 재생기가 잠금을 풀고 히어로로 넘긴다 */
  const h = document.documentElement,intro = document.getElementById("intro");
  const inIntro = !!intro && ixPlaying() && intro.getBoundingClientRect().bottom > window.innerHeight * 0.5;
  const off = () => {h.classList.add("ix-off");h.classList.remove("ix-on", "ix-active");};
  if (inIntro) {
    off();window.dispatchEvent(new Event("cine:scan"));window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    const t = document.getElementById("hero-title");if (t) {t.setAttribute("tabindex", "-1");t.focus({ preventScroll: true });}
  } else ixKeepPlace(off);
}
const ykIntro = {
  pref: ixPref, playing: ixPlaying,
  setPref(on) {
    try {if (on) localStorage.removeItem(IX_KEY);else localStorage.setItem(IX_KEY, "off");} catch (e) {}
    document.documentElement.classList.toggle("ix-pref-off", !on);
    if (!on) {if (ixPlaying()) ixHide();ixEmit("인트로를 껐습니다. 다음 방문부터 바로 본문이 열립니다.");} else
    ixEmit("인트로를 켰습니다. 다음 방문부터 재생됩니다.", !ixPlaying());
  },
  replay() {
    const h = document.documentElement;
    try {sessionStorage.removeItem(IX_SESSION);} catch (e) {}
    h.classList.remove("ix-off");
    if (!ixCalm()) h.classList.add("ix-on", "ix-active");
    window.dispatchEvent(new Event("cine:scan"));
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    ixEmit("");
    window.dispatchEvent(new Event("ix:play"));
    const sw = document.querySelector(".ix__ctl .ix__switch");if (sw) sw.focus({ preventScroll: true });
  },
  /* 인트로를 이번 탭에서만 건너뛴다 — 선호는 그대로(Résumé 로 갔다가 돌아올 때 처음부터 다시 보지 않게) */
  skipSession() {try {sessionStorage.setItem(IX_SESSION, "skip");} catch (e) {}}
};
if (typeof window !== "undefined") window.ykIntro = ykIntro;
function useIx() {
  const [st, set] = React.useState({ pref: true, playing: true });
  React.useEffect(() => {
    const up = () => set({ pref: ixPref(), playing: ixPlaying() });
    up();window.addEventListener("ix:change", up);window.addEventListener("pageshow", up);
    return () => {window.removeEventListener("ix:change", up);window.removeEventListener("pageshow", up);};
  }, []);
  return st;
}
function IxSwitch({ className }) {
  const { pref } = useIx();
  return (/*#__PURE__*/
    React.createElement("button", { type: "button", role: "switch", "aria-checked": pref, className: className + " ixsw font-sans", onClick: () => ykIntro.setPref(!pref),
      "aria-label": "인트로 " + (pref ? "켜짐 — 누르면 끄고 바로 본문으로" : "꺼짐 — 누르면 다음 방문부터 재생") }, /*#__PURE__*/
    React.createElement("span", { className: "font-ko" }, "\uC778\uD2B8\uB85C"), /*#__PURE__*/React.createElement("b", { className: "font-ko" }, pref ? "켜짐" : "꺼짐"), /*#__PURE__*/React.createElement("i", { "aria-hidden": "true" })
    ));

}
/* 상태 안내 — 설정을 바꿨을 때만 짧게(aria-live polite). 켰을 때는 ‘지금 보기’로 다시 재생할 수 있다 */
function IxNotice() {
  const [n, set] = React.useState(null);
  React.useEffect(() => {
    let t = 0;
    const on = (e) => {const d = e.detail || {};if (!d.msg) {set(null);return;}set(d);clearTimeout(t);t = setTimeout(() => set(null), 6000);};
    window.addEventListener("ix:change", on);
    return () => {window.removeEventListener("ix:change", on);clearTimeout(t);};
  }, []);
  return (/*#__PURE__*/
    React.createElement("div", { className: "ixn font-ko" + (n ? " is-on" : ""), role: "status", "aria-live": "polite" },
    n && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", null, n.msg), n.replay && /*#__PURE__*/React.createElement("button", { type: "button", onClick: () => ykIntro.replay() }, "\uC9C0\uAE08 \uBCF4\uAE30"))
    ));

}
/* 무리 — 같은 방향으로 흐르는 짧은 선들. 줄마다 하나의 묶음(g)만 움직여 그리기 비용을 줄인다(선 64개 · 변환 4개) */
const IX_ROWS = [0, 1, 2, 3].map((r) => {
  const y = [300, 344, 566, 610][r],out = []; /* 가운데 글자 띠(약 372~540)는 비운다 — 선이 문장을 가로지르지 않게 */
  for (let k = 0; k < 16; k++) {const x = -260 + k * 132 + (r * 47 + k * 29) % 41;out.push([x, y + (k * 13 + r * 7) % 9 - 4, 34 + (k * 7 + r * 5) % 26]);}
  return out;
});
/* 재생 시간표(초 · 기본 속도 기준) — intro.css 의 장면 창과 같은 숫자. 1.25배속으로 약 11초, 스크롤로 가속하면 약 8.5초
 * V7.2 — ALPHA SHEEP 뒤에 ‘2004년생의 선두에 서다’ 장면. V8 — 그 장면에 우상향 차트(봉 22개 · 추세선)가 그려지고(7.0~9.1),
 *   선언 · 이름은 0.45초 뒤로. 해 질 녘 색(호박 · 장밋빛 지평선) · 가로 렌즈 플레어 · 필름 낟알로 도입부의 밀도를 높였다 */
/* V42 — 약 9초: 문장이 완전히 보이는 정지 구간 · 이름 장면은 1.5배(읽을 시간 유지), 장면 사이 전환은 1.85배로 압축 */
const IX_T = { end: 13.75, name: 11.05, rate: 1.5, flow: 1.85, boost: 1.6, hold: 650 };
/* 정지 구간 — 장면 문장이 완전히 보이는 동안. 여기서는 입력이 있어도 가속하지 않는다(최소 노출 시간 보장). 이름 장면은 통째로 가속 없음 */
const IX_HOLD = [[0.6, 1.5], [2.0, 2.9], [3.4, 4.12], [5.6, 6.75], [7.75, 8.8], [9.95, 10.8]];
/* 우상향 차트 — 실제 시세가 아닌 상징 그래픽(데이터 · 수익률 표기 없음). 눌림(음봉)을 지나며 오른쪽 위로 올라간다.
 * 봉: 시가 = 앞 봉의 종가. 좌표는 viewBox 0 0 1000 400(아래가 0) */
const IX_CHART = (() => {
  const close = [14, 18, 16, 22, 27, 25, 31, 36, 33, 40, 46, 43, 50, 57, 54, 61, 67, 64, 72, 79, 76, 88];
  let o = 10;
  return close.map((c, i) => {const d = { x: 40 + i * 43, o, c, hi: Math.max(o, c) + 2 + i % 3, lo: Math.min(o, c) - 2 - (i + 1) % 3 };o = c;return d;});
})();
const ixY = (p) => 372 - p * 3.3;
function IxChart() {
  const C = IX_CHART,L = C[C.length - 1];
  const line = C.map((d, i) => (i ? "L" : "M") + " " + d.x + " " + ixY(d.c).toFixed(1)).join(" ");
  return (/*#__PURE__*/
    React.createElement("svg", { className: "ix__chart", viewBox: "0 0 1000 400", preserveAspectRatio: "xMidYMid meet", "aria-hidden": "true", focusable: "false" }, /*#__PURE__*/
    React.createElement("defs", null, /*#__PURE__*/
    React.createElement("linearGradient", { id: "ixArea", x1: "0", y1: "0", x2: "0", y2: "1" }, /*#__PURE__*/React.createElement("stop", { offset: "0", stopColor: "#EBB774", stopOpacity: ".34" }), /*#__PURE__*/React.createElement("stop", { offset: "1", stopColor: "#EBB774", stopOpacity: "0" }))
    ), /*#__PURE__*/
    React.createElement("g", { className: "ix__grid" }, [96, 188, 280].map((y) => /*#__PURE__*/React.createElement("line", { key: y, x1: "0", x2: "1000", y1: y, y2: y })), /*#__PURE__*/React.createElement("line", { className: "ix__base", x1: "0", x2: "1000", y1: "372", y2: "372" })), /*#__PURE__*/
    React.createElement("path", { className: "ix__area", d: line + " L " + L.x + " 372 L " + C[0].x + " 372 Z", fill: "url(#ixArea)" }),
    C.map((d, i) => /*#__PURE__*/
    React.createElement("g", { key: i, className: "ix__cdl" + (d.c < d.o ? " is-dn" : ""), style: { "--i": i } }, /*#__PURE__*/
    React.createElement("line", { x1: d.x, x2: d.x, y1: ixY(d.hi), y2: ixY(d.lo) }), /*#__PURE__*/
    React.createElement("rect", { x: d.x - 7, width: "14", y: ixY(Math.max(d.o, d.c)), height: Math.max(2, Math.abs(d.c - d.o) * 3.3) })
    )
    ),
    C.slice(1).map((d, i) => /*#__PURE__*/React.createElement("line", { key: "g" + i, className: "ix__seg ix__seg--glow", style: { "--i": i }, x1: C[i].x, y1: ixY(C[i].c), x2: d.x, y2: ixY(d.c) })),
    C.slice(1).map((d, i) => /*#__PURE__*/React.createElement("line", { key: "s" + i, className: "ix__seg", style: { "--i": i }, x1: C[i].x, y1: ixY(C[i].c), x2: d.x, y2: ixY(d.c) })), /*#__PURE__*/
    React.createElement("circle", { className: "ix__tip-ring", cx: L.x, cy: ixY(L.c), r: "16" }), /*#__PURE__*/
    React.createElement("circle", { className: "ix__tip", cx: L.x, cy: ixY(L.c), r: "5.5" }), /*#__PURE__*/
    React.createElement("text", { className: "ix__yr", x: C[0].x - 6, y: "394" }, "2004"), /*#__PURE__*/
    React.createElement("text", { className: "ix__yr ix__yr--now", x: L.x + 4, y: ixY(L.c) - 28, textAnchor: "end" }, "2027")
    ));

}
const ixHeld = (t) => t >= IX_T.name || IX_HOLD.some(([a, b]) => t >= a && t < b);
function IntroSequence() {
  const sec = React.useRef(null),stage = React.useRef(null);
  React.useEffect(() => {
    const h = document.documentElement,st = stage.current;
    if (!st) return;
    let raf = 0,t = 0,last = 0,fastUntil = 0,running = false,safety = 0,touchY = null;
    const write = () => st.style.setProperty("--t", t.toFixed(3));
    /* 매치 컷 — 히어로 이름(YUBIN KIM)의 화면 속 세로 중심. 재생 중에는 맨 위에 고정이라 화면 좌표 그대로 쓴다 */
    const measure = () => {
      const name = document.querySelector("#manifesto .hero-name");
      if (name) {const r = name.getBoundingClientRect();st.style.setProperty("--hy", Math.round(r.top + r.height / 2) + "px");}
    };
    /* 입력은 ‘빨리 보고 싶다’는 의사 — 잠깐 가속만 한다. delta 크기는 보지 않는다(큰 휠 한 번이 여러 장면이 되지 않게) */
    const fast = () => {fastUntil = performance.now() + IX_T.hold;};
    const onWheel = (e) => {if (e.deltaY > 0 || e.deltaX > 0) fast();};
    const onTouchStart = (e) => {touchY = e.touches[0] ? e.touches[0].clientY : null;};
    const onTouchMove = (e) => {if (touchY != null && e.touches[0] && touchY - e.touches[0].clientY > 6) fast();};
    const onKey = (e) => {
      if (e.key === "Escape") {stop(true);return;}
      const ctl = e.target && e.target.closest && e.target.closest("a,button,input,textarea,select");
      if (!ctl && ["ArrowDown", "PageDown", " ", "Spacebar", "End"].includes(e.key)) {e.preventDefault();fast();}
    };
    const frame = (now) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);last = now; /* 탭이 숨었다 돌아와도 한 번에 건너뛰지 않게 */
      t = Math.min(IX_T.end, t + dt * (ixHeld(t) ? IX_T.rate : IX_T.flow) * (now < fastUntil && !ixHeld(t) ? IX_T.boost : 1));
      write();
      if (t >= IX_T.end) {stop(false);return;}
      raf = requestAnimationFrame(frame);
    };
    /* 재생 중에는 인트로 밖(숨은 상단 메뉴 · 막 뒤의 본문)을 inert 로 — Tab · 스크린리더가 인트로 조작부터 만나게 */
    const inertize = (on) => {
      const intro = sec.current;
      const walk = (parent) => {
        for (const el of Array.from(parent.children)) {
          if (el === intro || /^(SCRIPT|STYLE|LINK)$/.test(el.tagName)) continue;
          if (intro && el.contains(intro)) {walk(el);continue;}
          if (on && !el.inert) {el.inert = true;el.setAttribute("data-ix-inert", "");} else
          if (!on && el.hasAttribute("data-ix-inert")) {el.inert = false;el.removeAttribute("data-ix-inert");}
        }
      };
      walk(document.body);
    };
    const listen = (on) => {
      const m = on ? "addEventListener" : "removeEventListener";
      window[m]("wheel", onWheel, { passive: true });window[m]("keydown", onKey);
      window[m]("touchstart", onTouchStart, { passive: true });window[m]("touchmove", onTouchMove, { passive: true });
    };
    /* 끝 — 잠금 해제 · 인트로 걷기 · (건너뛰었으면) 히어로로 초점. 이미 멈췄으면 false */
    function stop(skipped) {
      if (!running) return false;
      running = false;cancelAnimationFrame(raf);clearTimeout(safety);listen(false);inertize(false);
      h.classList.remove("ix-on", "ix-active", "ix-lock");h.classList.add("ix-off");
      window.dispatchEvent(new Event("cine:scan"));
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      const title = document.getElementById("hero-title");
      if (title && skipped) {title.setAttribute("tabindex", "-1");title.focus({ preventScroll: true });}
      ixEmit("");
      return true;
    }
    function start() {
      if (!h.classList.contains("ix-on") || h.classList.contains("ix-off") || ixCalm()) return;
      cancelAnimationFrame(raf);clearTimeout(safety);
      t = 0;write();running = true;window.__ixRun = true;
      h.classList.add("ix-active", "ix-lock");
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      measure();listen(true);inertize(true);
      /* 안전장치 — 어떤 이유로든 재생이 멈추면 정해진 시간 뒤 잠금을 푼다 */
      safety = setTimeout(() => stop(false), IX_T.end / IX_T.rate * 1000 + 5000);
      last = performance.now();raf = requestAnimationFrame(frame);
    }
    window.__ixStop = stop;
    const onPlay = () => start();
    const onHide = () => stop(false);
    const onErr = () => {if (running) stop(false);};
    const onResize = () => {if (running) measure();};
    /* Résumé 에서 ‘뒤로’ 돌아왔을 때(페이지 캐시 복원) — 이번 탭에서 건너뛰기로 했다면 인트로를 다시 세우지 않는다 */
    const onShow = (e) => {let skip = false;try {skip = sessionStorage.getItem(IX_SESSION) === "skip";} catch (x) {}if (e.persisted && skip && ixPlaying()) {ixHide();ixEmit("");}};
    window.addEventListener("ix:play", onPlay);window.addEventListener("pagehide", onHide);window.addEventListener("error", onErr);
    window.addEventListener("resize", onResize, { passive: true });window.addEventListener("pageshow", onShow);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => {if (running) measure();});
    start();
    return () => {
      stop(false);delete window.__ixStop;
      window.removeEventListener("ix:play", onPlay);window.removeEventListener("pagehide", onHide);window.removeEventListener("error", onErr);
      window.removeEventListener("resize", onResize);window.removeEventListener("pageshow", onShow);
    };
  }, []);
  const word = "ALPHA SHEEP";
  return (/*#__PURE__*/
    React.createElement("section", { id: "intro", ref: sec, className: "ix", "aria-label": "\uC778\uD2B8\uB85C \u2014 ALPHA SHEEP, 2004\uB144\uC0DD\uC758 \uC120\uB450\uC5D0 \uC11C\uB2E4(\uC6B0\uC0C1\uD5A5 \uADF8\uB798\uD504), \uBB34\uB9AC\uC5D0\uC11C \uBC97\uC5B4\uB09C \uC591\uC774 \uB418\uB2E4. \uAE40\uC720\uBE48" }, /*#__PURE__*/
    React.createElement("div", { ref: stage, className: "ix__stage" }, /*#__PURE__*/
    React.createElement("div", { className: "ix__bg", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("div", { className: "ix__dusk", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("i", { className: "ix__axis", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("div", { className: "ix__light", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("div", { className: "ix__warm", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("div", { className: "ix__vig", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("svg", { className: "ix__flock", viewBox: "0 0 1600 900", preserveAspectRatio: "xMidYMid slice", "aria-hidden": "true", focusable: "false" },
    IX_ROWS.map((row, r) => /*#__PURE__*/
    React.createElement("g", { key: r, className: "ix__row ix__row--" + r },
    row.map(([x, y, w], k) => /*#__PURE__*/React.createElement("line", { key: k, x1: x, y1: y, x2: x + w, y2: y }))
    )
    ), /*#__PURE__*/

    React.createElement("path", { className: "ix__alpha ix__alpha--w", pathLength: "1", d: "M 520 344 C 700 344 800 340 900 312 S 1150 200 1330 160 C 1460 132 1570 130 1680 136" }), /*#__PURE__*/
    React.createElement("circle", { className: "ix__alpha-dot ix__alpha--w", cx: "520", cy: "344", r: "3.2" }), /*#__PURE__*/
    React.createElement("path", { className: "ix__alpha ix__alpha--n", pathLength: "1", d: "M 628 300 C 720 300 790 294 850 262 S 950 170 1030 132" }), /*#__PURE__*/
    React.createElement("circle", { className: "ix__alpha-dot ix__alpha--n", cx: "628", cy: "300", r: "3.2" })
    ), /*#__PURE__*/

    React.createElement("p", { className: "ix__brand font-sans", "aria-hidden": "true" }, "Yubin Kim", /*#__PURE__*/React.createElement("span", { className: "font-ko" }, "\uD3EC\uD2B8\uD3F4\uB9AC\uC624 2026")), /*#__PURE__*/

    React.createElement("div", { className: "ix__scene ix__s1" }, /*#__PURE__*/React.createElement("p", { className: "ix__year font-serif" }, "2027"), /*#__PURE__*/React.createElement("p", { className: "ix__year-sub font-myeongjo" }, "\uC2DC\uB300\uAC00 \uBC14\uB00C\uB294 \uC21C\uAC04")), /*#__PURE__*/
    React.createElement("div", { className: "ix__scene ix__s2" }, /*#__PURE__*/React.createElement("p", { className: "ix__tk" }, /*#__PURE__*/React.createElement("i", { className: "ix__guide", "aria-hidden": "true" }), /*#__PURE__*/React.createElement("span", { className: "font-sans" }, "TREND KOREA"), " ", /*#__PURE__*/React.createElement("b", { className: "font-serif" }, "2027"), /*#__PURE__*/React.createElement("i", { className: "ix__guide", "aria-hidden": "true" }))), /*#__PURE__*/
    React.createElement("div", { className: "ix__scene ix__s3" }, /*#__PURE__*/React.createElement("p", { className: "ix__kw font-myeongjo" }, "2027\uB144\uC744 \uAD00\uD1B5\uD558\uB294 \uD0A4\uC6CC\uB4DC")), /*#__PURE__*/
    React.createElement("div", { className: "ix__scene ix__s4" }, /*#__PURE__*/
    React.createElement("p", { className: "ix__alpha-t font-serif", "aria-label": word },
    word.split("").map((c, i) => /*#__PURE__*/React.createElement("span", { key: i, "aria-hidden": "true", className: c === " " ? "ix__sp" : "ix__l", style: { "--i": i } }, /*#__PURE__*/React.createElement("i", null, c === " " ? " " : c)))
    ), /*#__PURE__*/
    React.createElement("i", { className: "ix__alpha-rule", "aria-hidden": "true" })
    ), /*#__PURE__*/
    React.createElement("div", { className: "ix__scene ix__s4b" }, /*#__PURE__*/
    React.createElement("p", { className: "ix__gen font-myeongjo" }, /*#__PURE__*/React.createElement("span", null, "2004\uB144\uC0DD\uC758"), " ", /*#__PURE__*/React.createElement("span", null, "\uC120\uB450\uC5D0 \uC11C\uB2E4")), /*#__PURE__*/
    React.createElement(IxChart, null)
    ), /*#__PURE__*/
    React.createElement("div", { className: "ix__scene ix__s5" }, /*#__PURE__*/
    React.createElement("p", { className: "ix__mf font-myeongjo" }, /*#__PURE__*/React.createElement("span", null, "\uBB34\uB9AC\uC5D0\uC11C \uBC97\uC5B4\uB09C"), " ", /*#__PURE__*/React.createElement("span", null, "\uC591\uC774 \uB418\uB2E4.")), /*#__PURE__*/
    React.createElement("p", { className: "ix__mf-ko font-ko" }, /*#__PURE__*/React.createElement("span", null, "\uD750\uB984\uC744 \uB530\uB974\uB294 \uC0AC\uB78C\uC774 \uC544\uB2C8\uB77C,"), " ", /*#__PURE__*/React.createElement("span", null, "\uBCC0\uD654\uB97C \uC2E4\uD589\uD558\uB294 \uC0AC\uB78C.")), /*#__PURE__*/
    React.createElement("p", { className: "ix__mf-en font-sans", lang: "en" }, "FOLLOW LESS. CREATE FIRST.")
    ), /*#__PURE__*/
    React.createElement("div", { className: "ix__scene ix__s6" }, /*#__PURE__*/
    React.createElement("div", { className: "ix__id" }, /*#__PURE__*/
    React.createElement("p", { className: "ix__ko font-serif", lang: "en" }, /*#__PURE__*/React.createElement("span", null, "YUBIN"), " ", /*#__PURE__*/React.createElement("span", null, "KIM")), /*#__PURE__*/
    React.createElement("p", { className: "ix__en font-myeongjo" }, "\uAE40\uC720\uBE48"), /*#__PURE__*/
    React.createElement("i", { className: "ix__rule", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("p", { className: "ix__tag font-myeongjo" }, "\uC2E4\uD589\uC740 \uAE30\uC220\uB85C, \uBC29\uD5A5\uC740 \uD310\uB2E8\uC73C\uB85C.")
    )
    ), /*#__PURE__*/


    React.createElement("i", { className: "ix__lb ix__lb--t", "aria-hidden": "true" }), /*#__PURE__*/React.createElement("i", { className: "ix__lb ix__lb--b", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("i", { className: "ix__door ix__door--l", "aria-hidden": "true" }), /*#__PURE__*/React.createElement("i", { className: "ix__door ix__door--r", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("i", { className: "ix__flash", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("i", { className: "ix__flare", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("i", { className: "ix__grain", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("p", { className: "ix__cue font-ko", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("span", null, "\uC2A4\uD06C\uB864\uD558\uBA74 \uBE60\uB974\uAC8C", /*#__PURE__*/React.createElement("em", null, " \xB7 Esc \uBC14\uB85C \uBCF8\uBB38")), /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/
    React.createElement("p", { className: "ix__credit font-ko" }, "ALPHA SHEEP \u2014 \u300A\uD2B8\uB80C\uB4DC \uCF54\uB9AC\uC544 2027\u300B(\uAE40\uB09C\uB3C4 \uC678)\uC758 2027\uB144 \uC2AC\uB85C\uAC74\uC744 \uC778\uC6A9\uD588\uC2B5\uB2C8\uB2E4. \u2018\uBB34\uB9AC\uC5D0\uC11C \uBC97\uC5B4\uB09C \uC591\uC774 \uB418\uB2E4\u2019\uB294 \uAC1C\uC778\uC801 \uC7AC\uD574\uC11D\uC774\uBA70, \uB3C4\uC11C \xB7 \uC800\uC790\uC640 \uC81C\uD734 \uAD00\uACC4\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4."), /*#__PURE__*/
    React.createElement("i", { className: "ix__bar", "aria-hidden": "true" }), /*#__PURE__*/

    React.createElement("div", { className: "ix__ctl font-sans" }, /*#__PURE__*/
    React.createElement("a", { className: "ix__cv font-ko", href: "resume.html", onClick: () => ykIntro.skipSession() }, /*#__PURE__*/React.createElement("span", { lang: "fr" }, "R\xE9sum\xE9"), " \uBCF4\uAE30"), /*#__PURE__*/
    React.createElement(IxSwitch, { className: "ix__switch" }), /*#__PURE__*/
    React.createElement("a", { className: "ix__skip font-ko", href: "#manifesto", onClick: (e) => {if (window.__ixStop && window.__ixStop(true)) e.preventDefault();} }, "\uBC14\uB85C \uBCF8\uBB38 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement("span", { "aria-hidden": "true" }, "\u2192"))
    )
    )
    ));

}

/* ============================================================ HERO — 사진 중심 첫 화면 (V6.1 복구)
 * 기준: 7bfd9a1e780 의 사진형 Hero(강남 사진 · 중앙 YUBIN KIM · 간결한 CTA). 스크롤 고정 · 카메라 연출 · 건축 모형은 넣지 않는다.
 * 첫 화면이 답할 것 — 누구인가(AI 전략·AX 실행) · 무엇을 하는가(구조화 · 실행) · 어디로 가면 근거가 있는가(CTA 셋) */
/* ============================================================ SIGNATURE — 부동산 × AI 두 작품(V15)
 * 첫 화면 바로 뒤: 직접 만들어 부동산 현장에서 시연한 서비스 2종. 그다음 흐름이 컨설팅(법률 AX) → 정책.
 * 사실만 — 보도(한국경제 · 중앙일보 실명, 2026. 11. 11) · 시연(9.30 코엑스 KREMA AI 전시관 · 11.11 부동산산업의 날) ·
 * LCP 5.2→2.0초 · 느린 4G(커밋 b876cb9 · 커밋 수는 배지에 쓰지 않음) · 필드워크 태그(실지조사 5단계 · 조문 24 · 지목 28). ‘AI 모델로 추천’이라 쓰지 않는다 — AI 로 만든 부동산 제품 */
const SIGNATURE = [
{ id: "sig-zipcatch", no: "Ⅰ", kind: "청약 · 공공임대 맞춤 추천", name: "ZipCatch", ko: "집캐치",
  line: "흩어진 청약 · 임대 공고 → 조건 3단계로 지원 가능 후보 정리",
  proof: ["한국경제 · 중앙일보 실명 보도", "공개 발표 · 시연 2회", "LCP 5.2→2.0초 · 느린 4G"],
  theater: "zc-home", go: ["써 보기", "https://zipcatch.vercel.app"],
  more: [["보도 원문", "https://www.hankyung.com/article/202611110211i"], ["제품 상세", "#ed-09"]] },
{ id: "sig-fieldwork", no: "Ⅱ", kind: "감정평가 3D 실지조사", name: "Appraiser Fieldwork", ko: "감정평가사 필드워크",
  line: "교재로 외우던 실지조사 → 3D 서울을 걸으며 5단계 수행",
  proof: ["실지조사 5단계 · 조문 24 · 지목 28", "KREMA AI 전시관 시연 · 9.30", "Three.js · WebGL"],
  pic: "fw-gwanghwamun", go: ["체험하기", "https://appraiser-fieldwork.vercel.app/"],
  more: [["현장 기록", "gallery.html#zipconomy"], ["제품 상세", "#ed-10"]] }];

function Signature() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "signature", ref: ref, className: "sig", "aria-labelledby": "sig-title" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement("header", { className: "sig__head reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "sig__k font-sans" }, /*#__PURE__*/React.createElement("b", { className: "font-ko" }, "\uBD80\uB3D9\uC0B0 \xD7 AI")), /*#__PURE__*/
    React.createElement("h2", { id: "sig-title", className: "sig__t font-ko" }, /*#__PURE__*/React.createElement("span", { className: "sig__ta" }, "\uBD80\uB3D9\uC0B0 \uD604\uC7A5\uC758 \uC9C8\uBB38\uC5D0,"), " ", /*#__PURE__*/React.createElement("span", { className: "sig__tb" }, "\uC9C1\uC811 \uB9CC\uB4E0 \uC81C\uD488\uC73C\uB85C \uB2F5\uD569\uB2C8\uB2E4")), /*#__PURE__*/
    React.createElement("p", { className: "sig__lead font-ko" }, "KREMA AI \uC804\uC2DC\uAD00\uACFC \uBD80\uB3D9\uC0B0\uC0B0\uC5C5\uC758 \uB0A0\uC5D0\uC11C \uC9C1\uC811 \uC2DC\uC5F0\uD55C \uB450 \uC791\uD488. \uAC19\uC740 \uD310\uB2E8\uC774 \uCEE8\uC124\uD305\uACFC \uC815\uCC45\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("ol", { className: "sig__list" },
    SIGNATURE.map((x, i) => /*#__PURE__*/
    React.createElement("li", { key: x.id, id: x.id, className: "sig__item reveal" + (i % 2 ? " sig__item--flip" : ""), style: { "--i": i } }, /*#__PURE__*/
    React.createElement("a", { className: "sig__shot", href: x.go[1], target: "_blank", rel: "noreferrer", "aria-label": x.ko + " " + x.go[0] },
    x.theater ? /*#__PURE__*/React.createElement(TheaterShot, { name: x.theater, alt: "" }) : /*#__PURE__*/
    React.createElement(Pic, { name: x.pic, fallback: "images/" + x.pic + ".jpg", sizes: "(max-width: 860px) 92vw, 56vw", alt: "", loading: "lazy", decoding: "async" }), /*#__PURE__*/
    React.createElement("span", { className: "sig__no font-serif", "aria-hidden": "true" }, x.no)
    ), /*#__PURE__*/
    React.createElement("div", { className: "sig__body" }, /*#__PURE__*/
    React.createElement("p", { className: "sig__kind font-ko" }, x.kind), /*#__PURE__*/
    React.createElement("h3", { className: "sig__name" }, /*#__PURE__*/React.createElement("span", { className: "font-serif", lang: "en" }, x.name), /*#__PURE__*/React.createElement("small", { className: "font-ko" }, x.ko)), /*#__PURE__*/
    React.createElement("p", { className: "sig__line font-ko" }, x.line), /*#__PURE__*/
    React.createElement("ul", { className: "sig__proof font-ko" }, x.proof.map((p) => /*#__PURE__*/React.createElement("li", { key: p }, p))), /*#__PURE__*/
    React.createElement("p", { className: "sig__acts font-ko" }, /*#__PURE__*/
    React.createElement("a", { className: "sig__go", href: x.go[1], target: "_blank", rel: "noreferrer" }, x.go[0], " ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 })),
    x.more.map(([t, h]) => /*#__PURE__*/React.createElement("a", _extends({ key: h, className: "sig__more", href: h }, /^https?:/.test(h) ? { target: "_blank", rel: "noreferrer" } : {}), t))
    )
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("nav", { className: "sig__flow font-ko reveal", "aria-label": "\uC774\uC5B4\uC9C0\uB294 \uD750\uB984" }, /*#__PURE__*/
    React.createElement("span", { className: "sig__step is-now" }, /*#__PURE__*/React.createElement("b", { className: "font-sans" }, "01"), "\uBD80\uB3D9\uC0B0 AI"), /*#__PURE__*/
    React.createElement("i", { "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("a", { className: "sig__step", href: "#atelier" }, /*#__PURE__*/React.createElement("b", { className: "font-sans" }, "02"), "\uCEE8\uC124\uD305 \xB7 \uC544\uB730\uB9AC\uC5D0 AX"), /*#__PURE__*/
    React.createElement("i", { "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("a", { className: "sig__step", href: "#policy" }, /*#__PURE__*/React.createElement("b", { className: "font-sans" }, "03"), "\uC815\uCC45 \xB7 \uC81C\uB3C4")
    )
    )
    ));

}

function HeroClassic() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "manifesto", ref: ref, className: "hero-scene hero-classic", "aria-labelledby": "hero-title" }, /*#__PURE__*/
    React.createElement("div", { className: "hero-scene__sticky" }, /*#__PURE__*/
    React.createElement("div", { className: "hero-photo", "aria-hidden": "true" }, /*#__PURE__*/

    React.createElement(Pic, { name: "hero-gangnam", fallback: "images/hero-gangnam-1000.jpg?v=1", sizes: "(max-width: 700px) 130vh, (max-width: 1100px) 165vh, 100vw", fetchpriority: "high" })
    ), /*#__PURE__*/
    React.createElement("div", { className: "hero-photo__scrim", "aria-hidden": "true" }), /*#__PURE__*/

    React.createElement("div", { className: "wrap reveal hero-copy" }, /*#__PURE__*/
    React.createElement("div", { className: "menu-rule hero-rule" }, /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/
    React.createElement("p", { className: "eyebrow hero-eyebrow font-ko" }, "AI \xD7 \uC815\uCC45 \xB7 \uD604\uC7A5 \uC2E4\uBB34"), /*#__PURE__*/
    React.createElement("h1", { id: "hero-title", className: "font-serif hero-name" }, /*#__PURE__*/
    React.createElement("span", { className: "sr-only" }, "\uAE40\uC720\uBE48 Yubin Kim \u2014 AI \xD7 \uC815\uCC45 \uC804\uBB38\uAC00 "), /*#__PURE__*/
    React.createElement("span", { "aria-hidden": "true", className: "hero-name__rows" }, /*#__PURE__*/
    React.createElement("span", { className: "hero-row" }, "YUBIN".split("").map((c, i) => /*#__PURE__*/React.createElement("span", { key: i, className: "h-ltr", style: { animationDelay: `${120 + i * 55}ms` } }, c))), /*#__PURE__*/
    React.createElement("span", { className: "hero-row" }, "KIM".split("").map((c, i) => /*#__PURE__*/React.createElement("span", { key: "k" + i, className: "h-ltr", style: { animationDelay: `${120 + (i + 6) * 55}ms` } }, c)))
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "hero-sub" }, /*#__PURE__*/
    React.createElement("p", { className: "font-ko hero-role" }, /*#__PURE__*/React.createElement("b", null, "AI \xD7 \uC815\uCC45 \uC804\uBB38\uAC00 \u2014 \uD604\uC7A5\uC758 \uACFC\uC81C\uB97C \uB370\uC774\uD130\uB85C \uAD6C\uC870\uD654\uD574 \uC2E4\uD589 \uB300\uC548\uC73C\uB85C \uC787\uC2B5\uB2C8\uB2E4")), /*#__PURE__*/
    React.createElement("p", { className: "font-ko hero-biz" }, /*#__PURE__*/React.createElement("a", { href: "#atelier" }, /*#__PURE__*/React.createElement("span", null, "\uAC1C\uC778\uC0AC\uC5C5"), "\uC544\uB730\uB9AC\uC5D0 AX \uB300\uD45C \u2014 \uB3C5\uB9BD AX \uCEE8\uC124\uD305 \uC2A4\uD29C\uB514\uC624")), /*#__PURE__*/
    React.createElement("p", { className: "font-ko hero-lead" }, "\uCCAD\uB144 \xB7 \uB3C4\uC2DC \xB7 \uD589\uC815\uC758 \uACFC\uC81C\uB97C,", /*#__PURE__*/React.createElement("br", null), "\uC791\uB3D9\uD558\uB294 \uB300\uC548\uC73C\uB85C.")
    ), /*#__PURE__*/
    React.createElement("div", { className: "hero-cta" }, /*#__PURE__*/
    React.createElement("a", { href: "#casebook", className: "btn hero-main" }, "\uB300\uD45C \uCF00\uC774\uC2A4 3\uC120 ", /*#__PURE__*/React.createElement(ArrowDown, { size: 15 })), /*#__PURE__*/
    React.createElement("a", { href: "#policy", className: "btn btn--ghost" }, "\uACF5\uACF5 \xB7 \uC815\uCC45 \uD2B8\uB799"), /*#__PURE__*/
    React.createElement("a", { href: "#ax-desk", className: "btn btn--ghost" }, "AI \xB7 \uBC95\uB960 AX")
    ), /*#__PURE__*/
    React.createElement("p", { className: "hero-alt" }, /*#__PURE__*/
    React.createElement("a", { href: "brief.html", "data-mode-go": "brief", className: "hero-brief font-ko" }, /*#__PURE__*/React.createElement("svg", { viewBox: "0 0 12 12", width: "14", height: "14", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("rect", { x: "1", y: "1", width: "4", height: "4", fill: "currentColor" }), /*#__PURE__*/React.createElement("rect", { x: "7", y: "1", width: "4", height: "4", fill: "currentColor" }), /*#__PURE__*/React.createElement("rect", { x: "1", y: "7", width: "4", height: "4", fill: "currentColor" }), /*#__PURE__*/React.createElement("rect", { x: "7", y: "7", width: "4", height: "4", fill: "currentColor" })), /*#__PURE__*/React.createElement("b", null, "\uD55C\uB208\uC5D0 \uBCF4\uAE30"), /*#__PURE__*/React.createElement("small", null, "\uAC04\uACB0 \uBAA8\uB4DC")), /*#__PURE__*/
    React.createElement("a", { href: "story.html", className: "hero-story font-ko" }, "\u2733 3\uBD84 \uC774\uC57C\uAE30\uB85C \uBCF4\uAE30 ", /*#__PURE__*/React.createElement("span", { "aria-hidden": "true" }, "\u2192"))
    )
    ), /*#__PURE__*/

    React.createElement("button", { type: "button", className: "ix-replay font-ko", onClick: () => ykIntro.replay() }, "\u25B6 \uC778\uD2B8\uB85C \uB2E4\uC2DC \uBCF4\uAE30"), /*#__PURE__*/
    React.createElement("a", { href: "#hub", className: "scroll-cue", "aria-label": "\uB2E4\uC74C \uB0B4\uC6A9\uC73C\uB85C" }, /*#__PURE__*/
    React.createElement("span", { className: "font-ko" }, "\uC544\uB798\uB85C"), /*#__PURE__*/
    React.createElement("i", null)
    )
    )
    ));

}

function Sticker({ cls = "", style = {}, children }) {
  return /*#__PURE__*/React.createElement("div", { className: `sticker ${cls}`, style: { position: "absolute", zIndex: 4, ...style } }, children);
}

/* ============================================================ MARQUEE */
function Marquee() {
  const items = ["YUBIN KIM OFFICE", "전략 컨설팅 × AI", "STRATEGY CONSULTING", "PROCESS AUTOMATION", "DATA-DRIVEN DECISIONS", "AI 강의 · LECTURES", "김유빈 · ETHAN KIM"];
  const Row = () => /*#__PURE__*/
  React.createElement("span", null, items.map((t, i) => /*#__PURE__*/
  React.createElement("span", { key: i, style: { display: "inline-flex", alignItems: "center", gap: "2.5rem" } }, /*#__PURE__*/
  React.createElement("span", { className: "font-serif", style: { fontSize: "1.5rem", fontWeight: 700, letterSpacing: ".02em" } }, t), /*#__PURE__*/
  React.createElement(Sparkle, { size: 18 })
  )
  ));

  const RowOutline = () => /*#__PURE__*/
  React.createElement("span", null, items.map((t, i) => /*#__PURE__*/
  React.createElement("span", { key: i, style: { display: "inline-flex", alignItems: "center", gap: "2.5rem" } }, /*#__PURE__*/
  React.createElement("span", { className: "font-cond m-outline", style: { fontSize: "1.15rem" } }, t), /*#__PURE__*/
  React.createElement(Sparkle, { size: 14, style: { opacity: .55 } })
  )
  ));

  return (/*#__PURE__*/
    React.createElement("div", { className: "marquee", style: { flexDirection: "column" } }, /*#__PURE__*/
    React.createElement("div", { className: "marquee__line" }, /*#__PURE__*/React.createElement("div", { className: "marquee__track" }, /*#__PURE__*/React.createElement(Row, null), /*#__PURE__*/React.createElement(Row, null))), /*#__PURE__*/
    React.createElement("div", { className: "marquee__line marquee__line--rev" }, /*#__PURE__*/React.createElement("div", { className: "marquee__track marquee__track--rev" }, /*#__PURE__*/React.createElement(RowOutline, null), /*#__PURE__*/React.createElement(RowOutline, null)))
    ));

}

/* ============================================================ LEDGER — at a glance */
/* 한눈에 — 숫자 대신 '무엇을 하는 사람인가' 세 문장. 문장마다 아래쪽의 실제 근거로 이어진다 */
const GLANCE = [
{ n: "01", ko: "문제를 정의합니다", en: "Problem Framing", href: "#ax-desk",
  d: "업무 흐름 · 제약 · 제도 · 이해관계를 먼저 읽습니다.", ev: "방대한 법률 실무 자료를 절차 · 쟁점 단위로 구조화 — 세부는 개인 문의" },
{ n: "02", ko: "실행 가능한 시스템을 만듭니다", en: "AX Implementation", href: "#ax-desk",
  d: "정의한 문제를 자동화와 제품으로 옮깁니다.", ev: "법률 AX 3종 공식 도입 · 반복 업무 자동화 · 직접 만든 도구 4가지" },
{ n: "03", ko: "판단과 제도로 연결합니다", en: "Human & Institutional Decisions", href: "#policy",
  d: "결과를 판단하는 사람이 이해하도록 만들고, 정책 논의의 자리에 나갑니다.", ev: "변호사 검토로 끝나는 AX 구조 · 국민 대토론회 정책 제안 발표 · 청년 정책 거버넌스" }];

/* ============================================================ 주요 실무 사례 — cases.html 사례집의 입구(첫 화면 다음)
 * 목록은 cases-data.js 의 CASES 와 같은 id · 이름 · 범주(test/cases.test.mjs 가 대조). 범주는 실제 수행 · 공개 시연 · 향후 확장만 */
const CASE_KIND = { actual: "실제 수행", demo: "공개 시연", future: "향후 확장" };
const CASE_INDEX = [
{ id: "bid", ko: "정비사업 비용 데이터 비교 분석", en: "Redevelopment Cost Data Analysis", kind: "actual", line: "흩어진 단가 자료 → 비교 기준선으로", badge: "세부 비공개" },
{ id: "comp-analysis", ko: "공익사업 실무 자료 구조화", en: "Public-Project Records Structuring", kind: "actual", line: "방대한 자료 → 절차 · 쟁점 구조로", badge: "세부 비공개" },
{ id: "transformation", ko: "법률회사 AI 전환·업무혁신 사례", en: "Legal AX & Process Innovation", kind: "actual", line: "역할 분담 공동 설계 → 공식 도입", badge: "AX 3종 공식 도입" },
{ id: "automation", ko: "반복 운영 업무 자동화", en: "Operations Automation", kind: "actual", line: "반복 사무 → 분류 · 발송 자동화로", badge: "세부 비공개" },
{ id: "reg-monitor", ko: "법령 · 규제 변화 검토 체계", en: "Regulatory Change Review", kind: "actual", line: "변화 감지 → 검토 대기열로", badge: "세부 비공개" },
{ id: "assembly", ko: "의결 서류 요건 점검 체계", en: "Resolution Document Review", kind: "actual", line: "서류 대조 → 요건 점검을 먼저", badge: "세부 비공개" },
{ id: "contract", ko: "계약 변경 조항 비교 체계", en: "Contract Change Review", kind: "actual", line: "변경본 → 조항 단위 비교로", badge: "세부 비공개" },
{ id: "quality", ko: "법률 AI 품질 검증 및 위험 관리", en: "Legal AI Quality Assurance", kind: "demo", line: "그럴듯한 답 → 근거 위치 · 정합성 규칙 R1–R8 로 검증", badge: "가상 사건 15건 전수 검출" }];

const CASE_CAPS = [
["법률산업 업무혁신", "Legal Operations", "법률 실무에서 현업 요구사항을 읽고 업무 프로세스를 개선합니다."],
["AI · 데이터 기반 문제 해결", "AI & Data", "자료 수집 · 데이터 구조화 · 업무 자동화 · AI 시스템 구현과 검증."],
["전략기획 · 사업적 사고", "Strategy", "조직의 문제를 구조화하고 기술과 경영 판단을 잇습니다."]];

/* 사례집(cases-data.js · bid)의 전 → 후 네 줄 그대로 — test/cases.test.mjs 가 같은지 확인 */
const CASE_BA = {
  before: ["세부 비공개"],
  after: ["세부 비공개"]
};
function CaseIndex() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "cases", ref: ref, className: "cx", "aria-labelledby": "cx-title" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement("header", { className: "cx__head reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "cx__k font-ko" }, "\uC8FC\uC694 \uC2E4\uBB34 \uC0AC\uB840"), /*#__PURE__*/
    React.createElement("h2", { id: "cx-title", className: "cx__t font-myeongjo" }, "\uBC95\uB960 \uC2E4\uBB34\uB97C \uC774\uD574\uD558\uACE0,", /*#__PURE__*/React.createElement("br", null), "\uC5C5\uBB34\uCCB4\uACC4\uB97C \uB2E4\uC2DC \uC124\uACC4\uD558\uB2E4."), /*#__PURE__*/
    React.createElement("p", { className: "cx__s font-ko" }, "\uBC95\uB960 AI \uC804\uD658 \xB7 \uD504\uB85C\uC138\uC2A4 \uAC1C\uC120 \xB7 \uC2DC\uC2A4\uD15C \uAD6C\uD604 \u2014 \uB300\uD45C \uC0AC\uB840 8\uC120")
    ), /*#__PURE__*/
    React.createElement("p", { className: "cx__chips reveal font-ko" }, CASE_CAPS.map(([ko]) => /*#__PURE__*/React.createElement("span", { key: ko }, ko))), /*#__PURE__*/
    React.createElement("ol", { className: "cx__list reveal" },
    CASE_INDEX.map((c, i) => /*#__PURE__*/
    React.createElement("li", { key: c.id }, /*#__PURE__*/React.createElement("a", { href: "cases.html#" + c.id }, /*#__PURE__*/
    React.createElement("span", { className: "cx__no font-sans" }, String(i + 1).padStart(2, "0")), /*#__PURE__*/
    React.createElement("span", { className: "cx__body" }, /*#__PURE__*/React.createElement("b", { className: "font-ko", title: c.en }, c.ko), /*#__PURE__*/React.createElement("span", { className: "cx__line font-ko" }, c.line), /*#__PURE__*/React.createElement("span", { className: "cx__badge font-ko" }, c.badge)), /*#__PURE__*/
    React.createElement("span", { className: "cx__kind cx__kind--" + c.kind + " font-ko" }, CASE_KIND[c.kind])
    ))
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "cx__foot font-ko" }, /*#__PURE__*/React.createElement("span", { className: "cx__kind cx__kind--actual" }, "\uC2E4\uC81C \uC218\uD589"), " \uC2E4\uBB34\uC5D0\uC11C \uC9C1\uC811 \uC218\uD589 ", /*#__PURE__*/React.createElement("span", { className: "cx__kind cx__kind--demo" }, "\uACF5\uAC1C \uC2DC\uC5F0"), " \uAC00\uC0C1 \uB370\uC774\uD130 \uC2DC\uC5F0 ", /*#__PURE__*/React.createElement("span", { className: "cx__kind cx__kind--future" }, "\uD5A5\uD6C4 \uD655\uC7A5"), " \uBBF8\uAD6C\uD604 \u2014 \uC138\uBD80 \uB9E5\uB77D\uC740 \uC0AC\uB840\uC9D1\uC5D0\uC11C."), /*#__PURE__*/
    React.createElement("p", { className: "cx__cta" }, /*#__PURE__*/React.createElement("a", { className: "btn", href: "cases.html" }, "\uC2E4\uBB34 \uC0AC\uB840\uC9D1 \uC804\uCCB4 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 14 })))
    )
    ));

}

/* V19 폰 첫머리 — 글 대신 사진으로: 현장 기록(JOURNAL 과 같은 사진 · 같은 캡션)을 옆으로 넘겨 본다. 폰(≤760)에서만 보이고, PC 화면 보기(html.yk-pc)면 숨김 */
function MobileReel() {
  return (/*#__PURE__*/
    React.createElement("section", { className: "mreel", "aria-labelledby": "mreel-h" }, /*#__PURE__*/
    React.createElement("div", { className: "mreel__head" }, /*#__PURE__*/
    React.createElement("h2", { id: "mreel-h", className: "font-ko" }, "\uC0AC\uC9C4\uC73C\uB85C \uBCF4\uB294 \uAE30\uB85D"), /*#__PURE__*/
    React.createElement("span", { className: "font-ko", "aria-hidden": "true" }, "\uC606\uC73C\uB85C \uB118\uAE30\uAE30 \u2192")
    ), /*#__PURE__*/
    React.createElement("ol", { className: "mreel__list" },
    JOURNAL.map((j) => /*#__PURE__*/
    React.createElement("li", { key: j.t }, /*#__PURE__*/
    React.createElement("a", { href: j.links[0].h, className: "mreel__card" }, /*#__PURE__*/
    React.createElement("span", { className: "mreel__img" },
    j.name ? /*#__PURE__*/React.createElement(Pic, { name: j.name, fallback: j.src, sizes: "82vw", alt: "", loading: "lazy" }) : /*#__PURE__*/
    React.createElement("img", { src: j.img, alt: "", loading: "lazy", decoding: "async" })
    ), /*#__PURE__*/
    React.createElement("span", { className: "mreel__cap" }, /*#__PURE__*/React.createElement("small", { className: "font-sans" }, j.when), /*#__PURE__*/React.createElement("b", { className: "font-ko" }, j.t))
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "mreel__note font-ko" }, "\uAE00\uC774 \uAE34 \uC124\uBA85\uC740 \uC811\uC5C8\uC2B5\uB2C8\uB2E4 \u2014 \uC804\uCCB4 \uAE00\uC740 ", /*#__PURE__*/React.createElement("button", { type: "button", "data-view-toggle": "pc" }, "PC \uD654\uBA74\uC73C\uB85C \uBCF4\uAE30"))
    ));

}

/* V21 랜딩 = 카테고리만 — 첫 화면 바로 아래 여섯 분야(간결 모드 brief.html 과 같은 이름 · 같은 순서 · test/brief.test.mjs) */
const HUB = [
{ n: "01", t: "부동산 AI", d: "집캐치 · 감정평가사 필드워크", p: "한국경제 · 중앙일보 실명 보도", href: "#signature" },
{ n: "02", t: "아뜰리에 AX", d: "개인사업 · 1인 AX 컨설팅 스튜디오", p: "대표 · 개인사업자", href: "#atelier" },
{ n: "03", t: "법률 AI 전환", d: "정비사업 법률 AX 3종 · 업무 자동화", p: "실제 수행 · 공식 도입", href: "#ax-desk" },
{ n: "04", t: "정책 참여", d: "제안 · 발표 · 위원 활동", p: "국민 대토론회 자산분과 1위(팀)", href: "#policy" },
{ n: "05", t: "실무 사례", d: "문제 → 설계 → 결과 8편", p: "실제 수행 · 공개 시연 구분", href: "cases.html" },
{ n: "06", t: "현장 기록 · 보도", d: "사진 · 지면 · 기사 원문", p: "부동산산업의 날 · 청년의날", href: "gallery.html" }];

/* V23 수상 · 선정 — 사이트에 이미 있는 상장 · 선정만(TRAJECTORY honor · 갤러리 상장 원본). 팀 · 분대 단위는 그대로 밝힌다 */
const HONORS = [
{ y: "2026. 9", by: "국민통합위원회 · 국민 대토론회", t: "자산분과 참여 팀 중 1위", k: "선정 · 팀 제안 · 발표", href: "gallery.html#national-debate" },
{ y: "2023. 12", by: "제2군단장 상장", t: "강원열린군대 스타트업 프로그램 2위", k: "상장 · 팀 Home_Ally", href: "gallery.html#cred-award-2023" },
{ y: "2023", by: "육군훈련소장 상장", t: "육군훈련소 최우수 분대", k: "상장 · 분대 단위", href: "gallery.html#cred-army-training-2023" },
{ y: "2022. 7", by: "육군정보통신학교장 상장", t: "학업성적 · 희생정신 우수", k: "상장 · 개인", href: "gallery.html#cred-award-2022" }];

const LAUREL = /*#__PURE__*/React.createElement("svg", { viewBox: "0 0 24 24", width: "22", height: "22", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("path", { d: "M8 20c-3-1.5-5-5-5-9 0-2 .5-3.7 1.3-5M16 20c3-1.5 5-5 5-9 0-2-.5-3.7-1.3-5M5.2 9.5c1 .3 1.8 1 2.2 2M4.4 13.3c1.1 0 2.1.6 2.7 1.5M6.3 16.8c1-.2 2 .1 2.8.8M18.8 9.5c-1 .3-1.8 1-2.2 2M19.6 13.3c-1.1 0-2.1.6-2.7 1.5M17.7 16.8c-1-.2-2 .1-2.8.8M12 7.2l1.1 2.2 2.4.4-1.7 1.7.4 2.4-2.2-1.1-2.2 1.1.4-2.4-1.7-1.7 2.4-.4z", fill: "none", stroke: "currentColor", strokeWidth: "1.3", strokeLinecap: "round", strokeLinejoin: "round" }));
/* V22 최근 소식 — 여섯 분야 바로 아래 세 줄(사실 · 출처는 gallery #social-news · #rei-day) */
const NEWS = [
{ k: "정책", t: "국회의원회관 정책발표회 연단에서 〈동네문화 UP〉 정책 제안 발표 · 12. 13 민주청년지도자 양성과정 7기 수료", d: "2026. 12. 6 · 12. 13 · 국회의원회관", img: "images/dyl-1213-cert-600.jpg", pos: "50% 14%", href: "gallery.html#dyl-1206" },
{ k: "공유", t: "하정우 국가인공지능전략위원회 상근부위원장, 특강 후기 게시물을 인스타그램 스토리로 공유", d: "11. 14 민주청년지도자 양성과정", img: "images/news/hjw-regram-selfie.jpg", pos: "50% 18%", href: "gallery.html#social-news" },
{ k: "보도", t: "한국경제 · 중앙일보, 집캐치 실명 보도", d: "2026. 11. 11 · 부동산산업의 날", img: "images/opt/rei-day-480.webp", pos: "52% 50%", href: "gallery.html#rei-day" }];

/* V34 — 경영진 요약(두괄식): 결론 한 줄 → 핵심 지표 4 → 경력 요약 표. 사이트에 이미 있는 사실 · 수치만 */
const EXEC = {
  lead: ["현장의 문제를 데이터로 구조화하고,\u00a0", "정책 대안으로 잇습니다."],
  sub: "법률 · 부동산 현장 실무, AI · 데이터 자동화, 공공 · 청년 정책 트랙 — 세 축을 한 사람이 연결합니다.",
  id: "AI × 정책 전문가 · 기술과 현장 이해도를 갖춘 정책 오퍼레이터",
  kpi: [
  ["1", "위", "국민 대토론회 자산분과", "참여 팀 중 · 팀 제안 · 발표", "#casebook"],
  ["6", "개", "공공 · 정책 트랙", "위원 · 평가단 · 패널 · 과정", "#policy"],
  ["3", "종", "법률 AX 공식 도입", "전 구성원 사용", "#ax-desk"],
  ["16", "건", "직접 설계 · 구현", "제품 · 시스템 · 콘텐츠", "#artifacts"]],

  /* 공공 · 정책 트랙 6 = KPI ‘6개’ — 항목을 바꾸면 숫자도 */
  pillars: [
  { k: "Public & Policy", t: "공공 · 정책 트랙", items: ["제9기 서초청년네트워크 부위원장", "민선 9기 서울시장 공약평가단", "국토교통부 제5기 2030 청년자문위원", "국무조정실 온라인 청년참여단", "국민권익위원회 청년정책 패널", "민주연구원 민주청년지도자 양성과정 7기 수료"], href: "#policy" },
  { k: "Field AX · PI", t: "현장 실무 AX · PI", items: ["법무법인 전략기획실 · 2026. 6 – 12", "정비사업 · 토지보상 법률 실무", "법률 AX 3종 공식 도입 · 전 구성원 사용", "반복 운영 업무 자동화"], href: "#tl-lawfirm" },
  { k: "Technical Ground", t: "기술 · 현장 이해", items: ["전기기능사 — 국가기술자격", "독일 Vattenfall Wärme Berlin AG 기술교육부서 인턴십(2022)", "AI 제품 직접 설계 · 배포 — 집캐치 · 감정평가사 필드워크", "SSAFY 13기 · 서울대 AIED 4기 · 서울 핀테크 아카데미 14기"], href: "#trajectory" }],

  career: [
  ["2026 –", "아뜰리에 AX 대표", "AX 컨설팅 스튜디오 · 개인사업자", "#atelier"],
  ["2026 –", "제9기 서초청년네트워크 부위원장", "청년 정책 거버넌스 · 운영위원회", "#tl-seocho"],
  ["2026", "민선 9기 서울시장 공약평가단", "시민의 자리에서 공약 평가", "#policy"],
  ["2026. 10 – 12", "민주청년지도자 양성과정 7기 수료", "민주연구원 · 정책 · 리더십", "#tl-dyl"],
  ["2026. 6 – 12", "법무법인 전략기획실 AX · PI", "정비사업 · 토지보상 법률 실무 · AI 업무 자동화", "#tl-lawfirm"],
  ["2022", "독일 Vattenfall 기술교육부서 인턴십", "Vattenfall Wärme Berlin AG · 전기공학 실습", "#tl-vattenfall"],
  ["2022 – 2026", "전문교육 7개 과정", "SSAFY · 서울대 AIED · 서울 핀테크 아카데미 외", "#trajectory"]]

};
function ExecSummary() {
  return (/*#__PURE__*/
    React.createElement("div", { className: "exs reveal", "aria-labelledby": "exs-h" }, /*#__PURE__*/
    React.createElement("p", { className: "exs__k font-ko" }, "\uD55C\uB208\uC5D0 \uBCF4\uB294 \uC694\uC57D"), /*#__PURE__*/
    React.createElement("h2", { id: "exs-h", className: "exs__lead font-ko" }, EXEC.lead.map((x) => /*#__PURE__*/React.createElement("span", { key: x }, x))), /*#__PURE__*/
    React.createElement("p", { className: "exs__sub font-ko" }, EXEC.sub), /*#__PURE__*/
    React.createElement("p", { className: "exs__id font-ko" }, EXEC.id), /*#__PURE__*/
    React.createElement("ol", { className: "exs__kpi" },
    EXEC.kpi.map(([n, u, t, c, href]) => /*#__PURE__*/
    React.createElement("li", { key: t }, /*#__PURE__*/React.createElement("a", { href: href }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, n, /*#__PURE__*/React.createElement("small", { className: "font-ko" }, u)), /*#__PURE__*/React.createElement("span", { className: "font-ko" }, t), /*#__PURE__*/React.createElement("em", { className: "font-ko" }, c)))
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "exs__pil" },
    EXEC.pillars.map((p) => /*#__PURE__*/
    React.createElement("div", { key: p.t, className: "exs__p" }, /*#__PURE__*/
    React.createElement("h3", { className: "font-ko" }, /*#__PURE__*/React.createElement("a", { href: p.href }, p.t)), /*#__PURE__*/
    React.createElement("ul", { className: "font-ko" }, p.items.map((x) => /*#__PURE__*/React.createElement("li", { key: x }, x)))
    )
    )
    ), /*#__PURE__*/
    React.createElement("table", { className: "exs__cv font-ko" }, /*#__PURE__*/
    React.createElement("caption", { className: "exs__cap" }, "\uACBD\uB825 \uC694\uC57D"), /*#__PURE__*/
    React.createElement("tbody", null,
    EXEC.career.map(([y, t, d, href]) => /*#__PURE__*/
    React.createElement("tr", { key: t }, /*#__PURE__*/React.createElement("th", { scope: "row", className: "font-sans" }, y), /*#__PURE__*/React.createElement("td", null, /*#__PURE__*/React.createElement("a", { href: href }, /*#__PURE__*/React.createElement("b", null, t))), /*#__PURE__*/React.createElement("td", null, d))
    )
    )
    )
    ));

}

/* V35 대표 케이스 3선 — [배경 · 문제 → AI · 데이터 접근 → 정책 · 현장 시사점] 같은 순서. 사이트에 이미 있는 사실 · 수치만(집캐치 story · 대토론회 gallery #national-debate · 법률 AX V31 공개 범위) */
const CB_STEPS = [["01", "배경 · 문제", "Context"], ["02", "AI · 데이터 접근", "Approach"], ["03", "정책 · 현장 시사점", "Implication"]];
const CASEBOOK = [
{ id: "cb-zipcatch", tag: "청년 주거 · 부동산 × AI", t: "집캐치 — 흩어진 공공 주거 공고를 한 지도로",
  rows: ["청약홈 · LH 두 곳에 흩어진 청약 · 공공임대 공고를, 청년이 자기 조건과 하나씩 대조해야 했다.",
  "공고를 한 지도로 모으고 지역 · 주거비 · 가구 3단계 조건으로 지원 가능한 후보만 남기는 서비스를 직접 설계 · 배포했다. 모바일 첫 화면 5.2 → 2.0초(느린 4G 측정).",
  "공공 주거 정책의 병목은 공급만이 아니라 ‘찾는 비용’에도 있다. 기관별 공고를 하나의 조건 체계로 묶는 일이 정책 전달의 출발점이 된다."],
  proof: ["한국경제 · 중앙일보 실명 보도", "공개 발표 · 시연 2회"], plate: "shot", cap: "집캐치 첫 화면", href: "#signature", go: "제품 보기" },
{ id: "cb-legal-ax", tag: "정비사업 · 토지보상 실무 × AX", t: "법률 AX — 반복은 프로그램에, 판단은 사람에게",
  rows: ["정비사업 · 토지보상 법률 실무에서 반복 대조와 확인을 사람이 처음부터 끝까지 맡고 있었다.",
  "현업과 역할을 나눠 함께 설계했다 — 법령 · 고시 변화 검토, 의결 서류 요건 점검, 계약 변경 조항 비교. 법률 AX 3종을 공식 도입해 전 구성원이 쓴다.",
  "인허가 · 보상 · 조합 행정처럼 서류 대조가 많은 공공 업무에도 같은 원칙을 옮길 수 있다 — 반복은 자동화하고, 판단과 책임은 담당자에게."],
  proof: ["법률 AX 3종 공식 도입", "법무법인 전략기획실 · 2026. 6 – 12"], plate: "type", href: "#ax-desk", go: "AX 개요 보기" },
{ id: "cb-policy", tag: "청년 자산 · 재정 정책 제안", t: "청년 초과세수 미래배당펀드 — 일회성 재정을 장기자산으로",
  rows: ["취업 진입 지연과 주거 · 교육 선행비용이 겹쳐 청년의 ‘첫 종잣돈’ 형성이 늦어진다. 개별 지원사업 중심 정책은 일회성 재정여력이 생겨도 장기자산으로 쌓이지 않는다.",
  "정부 합동 「청년 성장단계별 종합투자 추진전략」(2026. 8. 28)의 공식 통계 — 고령층–청년층 자산격차 3.9배 · ‘쉬었음’ 2030세대 65.1만 명 — 를 근거로 재원 · 대상 · 배당 규칙을 구조화했다.",
  "법정 절차를 마친 재정여력의 일부만 기금으로 운용하고, 운용수익만 소득수준별로 배당한다. 국가재정법 제90조의 세계잉여금 사용 순서를 전제로 설계했다."],
  proof: ["국민 대토론회 자산분과 1위(팀)", "제안서 · 발표자료 공개"], plate: "photo", cap: "국민 대토론회 자산분과 발표 · 2026. 9. 29", href: "gallery.html#national-debate", go: "제안서 보기" }];

/* V43 도판 — 케이스마다 실물 하나: 제품 화면 · 활자 도판(비공개 실무라 화면 대신 이름만) · 발표 현장 사진 */
function CasePlate({ c }) {
  if (c.plate === "type") return (/*#__PURE__*/
    React.createElement("div", { className: "cbk__plate cbk__plate--type" }, /*#__PURE__*/
    React.createElement("p", { className: "cbk__fig" }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, "3"), /*#__PURE__*/React.createElement("span", { className: "font-ko" }, "\uC885")), /*#__PURE__*/
    React.createElement("p", { className: "cbk__figt font-ko" }, "\uBC95\uB960 AX \uACF5\uC2DD \uB3C4\uC785"), /*#__PURE__*/
    React.createElement("ul", { className: "font-ko" }, /*#__PURE__*/React.createElement("li", null, "\uBC95\uB839 \xB7 \uACE0\uC2DC \uBCC0\uD654 \uAC80\uD1A0"), /*#__PURE__*/React.createElement("li", null, "\uC758\uACB0 \uC11C\uB958 \uC694\uAC74 \uC810\uAC80"), /*#__PURE__*/React.createElement("li", null, "\uACC4\uC57D \uBCC0\uACBD \uC870\uD56D \uBE44\uAD50"))
    ));

  return (/*#__PURE__*/
    React.createElement("figure", { className: "cbk__plate cbk__plate--" + c.plate },
    c.plate === "shot" ? /*#__PURE__*/
    React.createElement("picture", null, /*#__PURE__*/
    React.createElement("source", { type: "image/avif", srcSet: "images/product/zc-home-720.avif 720w, images/product/zc-home-1280.avif 1280w", sizes: "(max-width: 960px) 92vw, 520px" }), /*#__PURE__*/
    React.createElement("img", { src: "images/product/zc-home-720.webp", srcSet: "images/product/zc-home-720.webp 720w, images/product/zc-home-1280.webp 1280w", sizes: "(max-width: 960px) 92vw, 520px", alt: "\uC9D1\uCE90\uCE58 \uCCAB \uD654\uBA74 \u2014 \uCCAD\uC57D \xB7 \uACF5\uACF5\uC784\uB300 \uBAA8\uC9D1\uACF5\uACE0\uB97C \uC9C0\uB3C4\uC640 \uC22B\uC790\uB85C", width: "1280", height: "800", loading: "lazy", decoding: "async" })
    ) : /*#__PURE__*/
    React.createElement("img", { src: "images/debate-pitch-600.jpg", srcSet: "images/debate-pitch-600.jpg 600w, images/debate-pitch.jpg 900w", sizes: "(max-width: 960px) 92vw, 520px", alt: "\uAE40\uC720\uBE48 \u2014 \uAD6D\uBBFC \uB300\uD1A0\uB860\uD68C \uC790\uC0B0\uBD84\uACFC\uC5D0\uC11C \uCCAD\uB144 \uCD08\uACFC\uC138\uC218 \uBBF8\uB798\uBC30\uB2F9\uD380\uB4DC\uB97C \uBC1C\uD45C\uD558\uB294 \uBAA8\uC2B5", width: "900", height: "1200", loading: "lazy", decoding: "async" }), /*#__PURE__*/
    React.createElement("figcaption", { className: "font-ko" }, c.cap)
    ));

}
function Casebook() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "casebook", ref: ref, className: "cbk", "aria-labelledby": "cbk-t" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement("header", { className: "cbk__head reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "cbk__k font-ko" }, "\uB300\uD45C \uCF00\uC774\uC2A4 3\uC120"), /*#__PURE__*/
    React.createElement("h2", { id: "cbk-t", className: "cbk__t font-ko" }, "\uC138 \uAC1C\uC758 \uD604\uC7A5, \uD558\uB098\uC758 \uBC29\uC2DD"), /*#__PURE__*/
    React.createElement("p", { className: "cbk__lead font-ko" }, "\uBC30\uACBD\uACFC \uBB38\uC81C\uB97C \uBA3C\uC800 \uC801\uACE0, AI \xB7 \uB370\uC774\uD130\uB85C \uC811\uADFC\uD55C \uBC29\uBC95\uACFC \uC815\uCC45 \xB7 \uD604\uC7A5\uC5D0 \uB0A8\uB294 \uC2DC\uC0AC\uC810\uAE4C\uC9C0 \uAC19\uC740 \uC21C\uC11C\uB85C \uC815\uB9AC\uD588\uC2B5\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("ol", { className: "cbk__list" },
    CASEBOOK.map((c, i) => /*#__PURE__*/
    React.createElement("li", { key: c.id, id: c.id, className: "cbk__card reveal" }, /*#__PURE__*/
    React.createElement(CasePlate, { c: c }), /*#__PURE__*/
    React.createElement("div", { className: "cbk__body" }, /*#__PURE__*/
    React.createElement("p", { className: "cbk__tag font-ko" }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, pad2(i + 1)), c.tag), /*#__PURE__*/
    React.createElement("h3", { className: "cbk__name font-ko" }, c.t), /*#__PURE__*/
    React.createElement("dl", { className: "cbk__steps" },
    CB_STEPS.map(([n, ko, en], j) => /*#__PURE__*/
    React.createElement("div", { key: n, className: "cbk__step" }, /*#__PURE__*/
    React.createElement("dt", { className: "font-ko" }, /*#__PURE__*/React.createElement("b", { className: "font-sans" }, n), ko), /*#__PURE__*/
    React.createElement("dd", { className: "font-ko" }, c.rows[j])
    )
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "cbk__proof font-ko" }, c.proof.map((p) => /*#__PURE__*/React.createElement("span", { key: p }, p))), /*#__PURE__*/
    React.createElement("a", { href: c.href, className: "cbk__go font-ko" }, c.go, " ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 13 }))
    )
    )
    )
    )
    )
    ));

}

function CategoryHub() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "hub", ref: ref, className: "hub", "aria-labelledby": "hub-h" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement(ExecSummary, null), /*#__PURE__*/
    React.createElement("header", { className: "hub__head reveal" }, /*#__PURE__*/
    React.createElement("h2", { id: "hub-h", className: "font-ko" }, "\uD55C\uB208\uC5D0 \uBCF4\uB294 \uC5EC\uC12F \uBD84\uC57C"), /*#__PURE__*/
    React.createElement("a", { href: "brief.html", "data-mode-go": "brief", className: "hub__brief font-ko" }, "\uAC04\uACB0 \uBAA8\uB4DC\uB85C \uBCF4\uAE30 ", /*#__PURE__*/React.createElement("span", { "aria-hidden": "true" }, "\u2192"))
    ), /*#__PURE__*/
    React.createElement("ol", { className: "hub__grid reveal" },
    HUB.map((c, i) => /*#__PURE__*/
    React.createElement("li", { key: c.n, style: { "--i": i } }, /*#__PURE__*/
    React.createElement("a", { href: c.href }, /*#__PURE__*/
    React.createElement("span", { className: "hub__n font-serif" }, c.n), /*#__PURE__*/
    React.createElement("b", { className: "font-ko" }, c.t), /*#__PURE__*/
    React.createElement("span", { className: "hub__d font-ko" }, c.d), /*#__PURE__*/
    React.createElement("em", { className: "font-ko" }, c.p)
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "hub__honors reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "hub__news-k font-ko" }, "\uC218\uC0C1 \xB7 \uC120\uC815"), /*#__PURE__*/
    React.createElement("ol", null,
    HONORS.map((h) => /*#__PURE__*/
    React.createElement("li", { key: h.t }, /*#__PURE__*/
    React.createElement("a", { href: h.href }, /*#__PURE__*/
    React.createElement("i", { className: "hub__laurel" }, LAUREL), /*#__PURE__*/
    React.createElement("span", null, /*#__PURE__*/React.createElement("small", { className: "font-sans" }, h.y), /*#__PURE__*/React.createElement("b", { className: "font-ko" }, h.by), /*#__PURE__*/React.createElement("span", { className: "font-ko" }, h.t), /*#__PURE__*/React.createElement("em", { className: "font-ko" }, h.k))
    )
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "hub__news reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "hub__news-k font-ko" }, "\uCD5C\uADFC \uC18C\uC2DD"), /*#__PURE__*/
    React.createElement("ol", null,
    NEWS.map((x) => /*#__PURE__*/
    React.createElement("li", { key: x.k }, /*#__PURE__*/
    React.createElement("a", { href: x.href }, /*#__PURE__*/
    React.createElement("span", { className: "hub__news-img" }, /*#__PURE__*/React.createElement("img", { src: x.img, alt: "", loading: "lazy", decoding: "async", style: { objectPosition: x.pos } })), /*#__PURE__*/
    React.createElement("span", { className: "hub__news-txt" }, /*#__PURE__*/React.createElement("small", { className: "font-sans" }, x.k, " \xB7 ", /*#__PURE__*/React.createElement("span", { className: "font-ko" }, x.d)), /*#__PURE__*/React.createElement("b", { className: "font-ko" }, x.t))
    )
    )
    )
    )
    )
    )
    ));

}

/* V43 폰 엄지 막대 — 첫 화면을 지나면 화면 아래에 네 길. 아래로 읽는 동안(html.yk-sdown)과 연락 섹션에서는 비킨다 */
function ThumbBar() {
  React.useEffect(() => {
    const top = document.getElementById("manifesto"),end = document.getElementById("contact"),H = document.documentElement;
    if (!top || !end || !("IntersectionObserver" in window)) return;
    const seen = new Map();
    const io = new IntersectionObserver((es) => {es.forEach((e) => seen.set(e.target, e.isIntersecting));H.classList.toggle("yk-thumb", !seen.get(top) && !seen.get(end));});
    io.observe(top);io.observe(end);
    return () => {io.disconnect();H.classList.remove("yk-thumb");};
  }, []);
  return (/*#__PURE__*/
    React.createElement("nav", { className: "thumb font-ko", "aria-label": "\uBE60\uB978 \uC774\uB3D9" }, /*#__PURE__*/
    React.createElement("a", { href: "#casebook" }, "\uCF00\uC774\uC2A4"), /*#__PURE__*/React.createElement("a", { href: "#policy" }, "\uC815\uCC45"), /*#__PURE__*/React.createElement("a", { href: "resume.html" }, "\uC774\uB825\uC11C"), /*#__PURE__*/React.createElement("a", { href: "#contact", className: "thumb__main" }, "\uC5F0\uB77D\uD558\uAE30")
    ));

}

/* 목적별 입구 — 처음 온 사람이 1–2분 안에 다음 장으로 넘어가도록 세 갈래 */
const ENTRY = [
{ k: "01", who: "채용 담당자", hint: "1–2분 요약", line: "한 장 이력과 실무 사례 8선", steps: [["Résumé", "resume.html"], ["실무 사례집", "cases.html"]] },
{ k: "02", who: "실무 · 기술 검증", hint: "직접 작동", line: "시제품과 공개 시연을 직접 써 보기", steps: [["Trial Brief", "trial-brief.html"], ["법률 AX 시연", "legal-ax.html"], ["범용 AX 3종", "#ax-c"]] },
{ k: "03", who: "신뢰 · 현장 증거", hint: "보도 · 기록", line: "언론 보도 · 현장 사진 · 비공개 기록", steps: [["11.11 보도 · 현장", "gallery.html#rei-day"], ["비공개 기록 열람실", "vault.html"]] }];

function EntryTracks() {
  return (/*#__PURE__*/
    React.createElement("section", { id: "entry", className: "entry", "aria-labelledby": "entry-h" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement("h2", { id: "entry-h", className: "entry__h font-ko" }, "\uC5B4\uB514\uC11C\uBD80\uD130 \uBCF4\uC2DC\uACA0\uC5B4\uC694?"), /*#__PURE__*/
    React.createElement("ol", { className: "entry__list" },
    ENTRY.map((e) => /*#__PURE__*/
    React.createElement("li", { key: e.k, className: "entry__item" }, /*#__PURE__*/
    React.createElement("p", { className: "entry__k font-sans" }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, e.k), e.hint), /*#__PURE__*/
    React.createElement("h3", { className: "font-ko" }, e.who), /*#__PURE__*/
    React.createElement("p", { className: "entry__line font-ko" }, e.line), /*#__PURE__*/
    React.createElement("p", { className: "entry__steps font-ko" }, e.steps.map(([t, h], k) => /*#__PURE__*/React.createElement(React.Fragment, { key: h }, k ? /*#__PURE__*/React.createElement("i", { "aria-hidden": "true" }, "\u2192") : null, /*#__PURE__*/React.createElement("a", { href: h }, t))))
    )
    )
    )
    )
    ));

}

function Ledger() {
  const ref = useReveal();
  /* 숫자 — 화면에 들어오면 0에서 제 값까지(움직임 줄이기면 그대로). 글자 자체는 프리렌더된 최종값 */
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const b = e.target,to = parseInt(b.getAttribute("data-count"), 10);let t0 = 0;
      if (!(to > 0)) return;
      const run = (ts) => {if (!t0) t0 = ts;const p = Math.min(1, (ts - t0) / 1200);b.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));if (p < 1) requestAnimationFrame(run);};
      requestAnimationFrame(run);
    }), { threshold: 0.6 });
    el.querySelectorAll("[data-count]").forEach((b) => io.observe(b));
    return () => io.disconnect();
  }, []);
  /* 작업 목록(EDITIONS)에서 바로 센다 — 항목을 더하거나 빼도 숫자가 어긋나지 않게 */
  const facts = [
  [String(EDITIONS.length), "결과물"], [String(EDITIONS.filter((e) => /배포 완료|사내 운영/.test(e.status)).length), "배포 · 사내 운영"],
  ["4", "AI · 데이터 전문교육"], ["3", "수상 · 표창"]];

  return (/*#__PURE__*/
    React.createElement("section", { id: "glance", ref: ref, className: "ledger glance", "aria-labelledby": "glance-title" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap reveal" }, /*#__PURE__*/
    React.createElement("h2", { id: "glance-title", className: "glance__h" }, /*#__PURE__*/React.createElement("span", { className: "font-ko" }, "\uC774\uB807\uAC8C \uC77C\uD569\uB2C8\uB2E4")), /*#__PURE__*/
    React.createElement("ol", { className: "glance__list" },
    GLANCE.map((g) => /*#__PURE__*/
    React.createElement("li", { key: g.n }, /*#__PURE__*/
    React.createElement("a", { href: g.href, className: "glance__item" }, /*#__PURE__*/
    React.createElement("b", { className: "font-serif" }, g.n), /*#__PURE__*/
    React.createElement("h3", null, /*#__PURE__*/React.createElement("span", { className: "font-ko" }, g.ko)), /*#__PURE__*/
    React.createElement("p", { className: "glance__d font-ko" }, g.d), /*#__PURE__*/
    React.createElement("p", { className: "glance__ev font-ko" }, /*#__PURE__*/React.createElement("span", null, "\uADFC\uAC70"), g.ev)
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "glance__facts font-ko" },
    facts.map(([n, k]) => /*#__PURE__*/React.createElement("span", { key: k }, /*#__PURE__*/React.createElement("b", { className: "font-serif", "data-count": n }, n), k))
    )
    )
    ));

}

/* ============================================================ 범용 AX 확장 3종(C) — 개인 구현 · 공개 시연
 * 앱은 ax-lab/(Vite · React · TypeScript · Vitest) → ax/ 로 빌드. 아래 수치는 ax/eval-report.json(빌드 때 Vitest 와 벤치마크를 실제로 실행한 값)과
 * 같아야 하며 test/ax-c.test.mjs 가 대조한다. 실제 값이 없으면 url · tests · m 을 null 로 두면 '준비 중'으로 표시된다(가짜 수치 금지) */
const AX_C_LABEL = "개인 구현 · 공개 시연 (가상 벤치마크 검증)";
const AX_C = [
{ code: "C-1", id: "reconcile-gate", ko: "데이터 교차검증 게이트", en: "ReconcileGate · Data Reconciliation & Anomaly Gate",
  domains: ["부동산 · 자산관리", "구매 · 정산", "경영기획 · 재무"],
  line: "양식이 다른 대장 · 요약 · API → 단위 환산 뒤 불일치만 승인 큐로",
  mechanism: "결정론적 파서 → 단위 환산 · 키 매칭 → MATCH · MISMATCH · MISSING · DUP · ANOMALY → 사유 필수 승인 → 정제 CSV · 감사기록",
  url: "ax/reconcile-gate/", tests: { passed: 13, total: 13 }, m: { planted: 15, detected: 15, falsePositives: 0 } },
{ code: "C-2", id: "ops-triage", ko: "리스크 차단형 인바운드 트리아지", en: "Ops Triage & Circuit Breaker",
  domains: ["CS · 운영", "B2B SaaS · 영업", "이커머스"],
  line: "고위험 · 근거 미달 요청 → 자동 발송을 코드로 잠그고 승인 대기로",
  mechanism: "의도 · 긴급도 · 위험 등급 → 정책 조항 ID 인용 초안 → 차단 사유 코드 → HARD BLOCK · 승인 발송",
  url: "ax/ops-triage/", tests: { passed: 12, total: 12 }, m: { trapTotal: 12, trapBlocked: 12, missed: 0, normalTotal: 8, normalAllowed: 8, citeCorrect: 18, citeTotal: 18 } },
{ code: "C-3", id: "claim-verifier", ko: "의사결정 메모 팩트체커", en: "Claim-to-Source Verifier",
  domains: ["전략기획", "리서치 · 컨설팅", "경영지원 · 임원 보고"],
  line: "브리핑의 숫자 · 날짜 · 고유명사 → 원문 줄과 1:1 대조 후 승인",
  mechanism: "Stage 1 초안 → Stage 2 독립 검증(수치 · 단위 · 기간 · 고유명사 · 인과) → 미해결 시 내보내기 잠금",
  url: "ax/claim-verifier/", tests: { passed: 11, total: 11 }, m: { cases: 10, detected: 10, located: 10, falsePositives: 0 } }];

const axcProof = (c) => {
  if (!c.m) return null;
  if (c.code === "C-1") return `심은 결함 ${c.m.planted}건 중 ${c.m.detected}건 검출 · 오탐 ${c.m.falsePositives}건`;
  if (c.code === "C-2") return `고위험 ${c.m.trapTotal}건 중 ${c.m.trapBlocked}건 차단(미탐지 ${c.m.missed}) · 정상 ${c.m.normalTotal}건 중 ${c.m.normalAllowed}건 자동 발송`;
  return `고의 왜곡 ${c.m.cases}건 중 ${c.m.detected}건 탐지 · 위치 특정 ${c.m.located}건 · 오탐 ${c.m.falsePositives}건`;
};

/* ============================================================ COMPOSITE — 6축 역량 지도
 * 숙련도 점수 · 퍼센트를 쓰지 않는다 — 육각형은 근거가 있는 여섯 영역의 지도이고, 꼭짓점마다 [핵심 한 줄] + [대표 실적 2] + [자격 · 교육]만 보인다.
 * id(dom-NN)는 챗봇 · 깊은 링크가 쓰므로 고정(dom-04 는 정책 · 소통 축의 별칭). 실적 문장은 사이트 본문 · docs/content-matrix.md 에 근거 */
const HEX = [
{ id: "dom-01", ko: "AI 전략 · 문제정의", short: "AI 전략", en: "AI Strategy & Problem Framing", href: "cases.html#comp-analysis",
  line: "무엇을 먼저 하고, 무엇을 AI에 맡길지 정합니다",
  wins: [["법률 실무 자료 절차 · 쟁점 구조화(세부 비공개)", "actual"], ["업무 우선순위 기준 설계", "actual"]],
  badges: ["법무법인 전략기획실", "명지대 AI 데이터 매니지먼트 그랜드마스터"] },
{ id: "dom-02", ko: "AX 실행 · 업무자동화", short: "AX 실행", en: "AX Implementation", href: "#ax-desk",
  line: "반복되는 판단의 앞단을 시스템으로 옮깁니다",
  wins: [["법률 AX 3종 공식 도입 · 반복 업무 자동화", "actual"], ["범용 AX 3종(C-1 ~ C-3) 구현 · 가상 벤치마크 검증", "demo"]],
  badges: ["SSAFY 13기", "서울대 AIED 4기"] },
{ id: "dom-03", ko: "데이터 · 정합성 검증", short: "데이터 검증", en: "Data Integrity & Verification", href: "#ax-c",
  line: "숫자는 원문과 대조되기 전까지 확정하지 않습니다",
  wins: [["Trial Brief 정합성 규칙 R1–R8 — 가상 사건 15건 전수 검출", "demo"], [() => `교차검증 결함 ${AX_C[0].m.detected}/${AX_C[0].m.planted} · 왜곡 탐지 ${AX_C[2].m.detected}/${AX_C[2].m.cases}(가상 벤치마크)`, "demo"]],
  badges: ["공공데이터 API", "서울 핀테크 아카데미 14기"] },
{ id: "dom-06", ko: "법률 · 부동산 도메인", short: "법률·부동산", en: "Legal & Real Estate", href: "career.html",
  line: "정비사업 · 보상 · 청약 실무를 제품의 언어로 옮깁니다",
  wins: [["법무법인 송무 · 정비사업 실무", "actual"], ["제11회 부동산산업의 날 — 집캐치 발표 · 시연", "actual"]],
  badges: ["KREMA 3기", "분양대행자 자격", "건국대 스마트건설"] },
{ id: "dom-07", ko: "제품 기획 · 단독 배포", short: "제품·배포", en: "Product & Shipping", href: "#tools",
  line: "필요한 도구는 혼자 끝까지 만들어 배포합니다",
  wins: [["집캐치 — 한국경제 · 중앙일보 실명 소개", "demo"], ["법조시장 한눈에 · Atelier AX · 국정 상황판", "demo"]],
  badges: ["React", "Vercel", "공공데이터 API"] },
{ id: "dom-05", alias: ["dom-04"], ko: "정책 · 소통 · 거버넌스", short: "정책·소통", en: "Policy, Communication & Governance", href: "#policy",
  line: "현장의 문제를 제도의 언어로 옮깁니다",
  wins: [["국민 대토론회 자산분과 참여 팀 중 1위(제안 · 발표)", "actual"], ["서초청년네트워크 9기 운영위원회 부위원장", "actual"]],
  badges: ["서울대 AIED 4기", "민선 9기 서울시장 공약평가단"] }];

const HEX_C = 200,HEX_R = 132;
const hexPt = (i, r) => {const a = (-90 + i * 60) * Math.PI / 180;return [HEX_C + r * Math.cos(a), HEX_C + r * Math.sin(a)];};
const hexPts = (r) => HEX.map((_, i) => hexPt(i, r).map((v) => v.toFixed(1)).join(",")).join(" ");
const hexMid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

function HexMap() {
  const box = React.useRef(null);
  const [act, setAct] = React.useState(0);
  const [drawn, setDrawn] = React.useState(false);
  React.useEffect(() => {
    const el = box.current;
    if (!el || !("IntersectionObserver" in window)) {setDrawn(true);return;}
    const io = new IntersectionObserver((es) => {if (es.some((e) => e.isIntersecting)) {setDrawn(true);io.disconnect();}}, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  React.useEffect(() => {
    /* #dom-01 같은 깊은 링크(챗봇 · 외부)로 들어오면 그 축을 고른다 */
    const pick = () => {const h = location.hash.slice(1);const i = HEX.findIndex((x) => x.id === h || (x.alias || []).includes(h));if (i > -1) setAct(i);};
    pick();window.addEventListener("hashchange", pick);
    return () => window.removeEventListener("hashchange", pick);
  }, []);
  const cur = HEX[act];
  const v = hexPt(act, HEX_R),pv = hexPt((act + 5) % 6, HEX_R),nv = hexPt((act + 1) % 6, HEX_R);
  const sector = [[HEX_C, HEX_C], hexMid(v, pv), v, hexMid(v, nv)].map((p) => p.map((x) => x.toFixed(1)).join(",")).join(" ");
  const tilt = v[0] > HEX_C + 1 ? 3 : v[0] < HEX_C - 1 ? -3 : 0; /* 고른 축 쪽으로 격자만 살짝 기운다 */
  const onKey = (e) => {
    const k = e.key;
    if (k === "ArrowRight" || k === "ArrowDown") {e.preventDefault();setAct((act + 1) % 6);} else
    if (k === "ArrowLeft" || k === "ArrowUp") {e.preventDefault();setAct((act + 5) % 6);} else
    if (k === "Home") {e.preventDefault();setAct(0);} else if (k === "End") {e.preventDefault();setAct(5);}
  };
  React.useEffect(() => {const b = box.current && box.current.querySelector('.hex__tabs [aria-selected="true"]');if (b && box.current.contains(document.activeElement) && document.activeElement !== b && document.activeElement.closest(".hex__tabs")) b.focus();}, [act]);
  return (/*#__PURE__*/
    React.createElement("div", { ref: box, className: "hex" + (drawn ? " is-drawn" : "") }, /*#__PURE__*/
    React.createElement("div", { className: "hex__fig" }, /*#__PURE__*/
    React.createElement("svg", { viewBox: "-64 8 528 384", "aria-hidden": "true", focusable: "false" }, /*#__PURE__*/
    React.createElement("g", { className: "hex__grid", style: { transform: `rotate(${tilt}deg)` } },
    [0.25, 0.5, 0.75, 1].map((k, i) => /*#__PURE__*/React.createElement("polygon", { key: k, points: hexPts(HEX_R * k), pathLength: "1", style: { "--d": i * 0.12 + "s" } })),
    HEX.map((x, i) => {const [px, py] = hexPt(i, HEX_R);return /*#__PURE__*/React.createElement("line", { key: x.id, className: i === act ? "on" : "", x1: HEX_C, y1: HEX_C, x2: px.toFixed(1), y2: py.toFixed(1), pathLength: "1", style: { "--d": 0.3 + i * 0.05 + "s" } });})
    ), /*#__PURE__*/
    React.createElement("polygon", { className: "hex__sector", points: sector }), /*#__PURE__*/
    React.createElement("g", { className: "hex__orbit", style: { transform: `rotate(${act * 60}deg)` } }, /*#__PURE__*/React.createElement("circle", { cx: HEX_C, cy: HEX_C - HEX_R - 16, r: "4" })),
    HEX.map((x, i) => {
      const [nx, ny] = hexPt(i, HEX_R),[lx, ly] = hexPt(i, HEX_R + 34);
      const anchor = lx > HEX_C + 5 ? "start" : lx < HEX_C - 5 ? "end" : "middle";
      return (/*#__PURE__*/
        React.createElement("g", { key: x.id, className: "hex__node" + (i === act ? " on" : ""), style: { "--d": 0.55 + i * 0.07 + "s" }, onClick: () => setAct(i), onMouseEnter: (e) => {if (e.nativeEvent && e.nativeEvent.pointerType !== "touch") setAct(i);} }, /*#__PURE__*/
        React.createElement("circle", { className: "hex__hit", cx: nx.toFixed(1), cy: ny.toFixed(1), r: "24" }), /*#__PURE__*/
        React.createElement("circle", { className: "hex__dot", cx: nx.toFixed(1), cy: ny.toFixed(1), r: "7" }), /*#__PURE__*/
        React.createElement("text", { x: lx.toFixed(1), y: (ly + (i === 0 ? -4 : i === 3 ? 8 : 0)).toFixed(1), textAnchor: anchor, dominantBaseline: "middle", className: "font-ko" }, x.short)
        ));

    })
    ), /*#__PURE__*/
    React.createElement("p", { className: "hex__note font-ko" }, "\uC219\uB828\uB3C4 \uC810\uC218\uAC00 \uC544\uB2C8\uB77C \uADFC\uAC70\uAC00 \uC788\uB294 \uC5EC\uC12F \uC601\uC5ED\uC758 \uC9C0\uB3C4\uC785\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("div", { className: "hex__side" }, /*#__PURE__*/
    React.createElement("div", { className: "hex__tabs", role: "tablist", "aria-label": "\uC5ED\uB7C9 6\uCD95", onKeyDown: onKey },
    HEX.map((x, i) => /*#__PURE__*/
    React.createElement("button", { key: x.id, id: x.id, type: "button", role: "tab", "aria-selected": i === act, "aria-controls": "hex-panel", tabIndex: i === act ? 0 : -1, onClick: () => setAct(i) }, /*#__PURE__*/
    React.createElement("b", { className: "font-serif" }, String(i + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("span", { className: "font-ko" }, x.short)
    )
    ),
    HEX.flatMap((x) => (x.alias || []).map((a) => /*#__PURE__*/React.createElement("span", { key: a, id: a, className: "hex__alias", "aria-hidden": "true" })))
    ), /*#__PURE__*/
    React.createElement("div", { id: "hex-panel", role: "tabpanel", "aria-labelledby": cur.id, className: "hex__panel", key: cur.id }, /*#__PURE__*/
    React.createElement("p", { className: "hex__k font-sans" }, String(act + 1).padStart(2, "0"), " / 06"), /*#__PURE__*/
    React.createElement("h3", { className: "hex__t font-ko" }, cur.ko), /*#__PURE__*/
    React.createElement("p", { className: "hex__line font-myeongjo" }, cur.line), /*#__PURE__*/
    React.createElement("p", { className: "hex__h font-ko" }, "\uB300\uD45C \uC2E4\uC801"), /*#__PURE__*/
    React.createElement("ol", { className: "hex__wins font-ko" },
    cur.wins.map(([t, k]) => {const txt = typeof t === "function" ? t() : t;return /*#__PURE__*/React.createElement("li", { key: txt }, /*#__PURE__*/React.createElement("span", null, txt), /*#__PURE__*/React.createElement("i", { className: "cx__kind cx__kind--" + k }, k === "actual" ? "실제 수행" : "개인 공개 시연"));})
    ), /*#__PURE__*/
    React.createElement("p", { className: "hex__h font-ko" }, "\uC790\uACA9 \xB7 \uAD50\uC721"), /*#__PURE__*/
    React.createElement("p", { className: "hex__badges font-ko" }, cur.badges.map((b) => /*#__PURE__*/React.createElement("span", { key: b }, b))), /*#__PURE__*/
    React.createElement("a", { className: "hex__go font-ko", href: cur.href }, "\uADFC\uAC70 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 14 }))
    )
    )
    ));

}

/* ============================================================ LECTURES — 강의 프로그램 */
const LECTURE_TRACKS = [
{ key: "foundation", label: "Track A — AI 파운데이션", ko: "도구를 쓰는 사람에서, 도구를 설계하는 사람으로",
  desc: "개념부터 에이전트 설계까지. SSAFY 13기의 엔지니어링 훈련과 서울대 AIED 4기의 프롬프트 아키텍처·교수법을 실무 언어로 옮긴 네 과정입니다." },
{ key: "domain", label: "Track B — 도메인 적용", ko: "만들어 본 사람만 가르칠 수 있는 것",
  desc: "직접 설계·배포해 운영 중인 시스템에서 나온 네 과정. KREMA 3기의 시장 데이터 전략과 현장 산출물을 사례로 다룹니다." },
{ key: "realestate", label: "Track C — 부동산 · 자산관리", ko: "자산은 숫자로, 계약은 근거로",
  desc: "AI와 나란히 서는 두 번째 전문 영역. 분양대행자 자격과 KREMA 3기, 법률 송무 실무, 정비사업 데이터 자동화와 부동산 직무 체험관 설계에서 나온 네 과정입니다." }];


const LECTURES = [
/* ---- Track A — AI 파운데이션 ---- */
{ id: "lec-01", n: "01", track: "foundation", color: "var(--sky)", Icon: Cpu,
  title: "AI 기초 개념 — 무엇이 되고 무엇이 안 되는가",
  lead: "모델이 어떻게 답을 만드는지 알면, 어디까지 맡길지 판단할 수 있습니다.",
  who: "전 직군 입문자 · 도입을 검토하는 관리자",
  hours: "2시간",
  modules: ["토큰·맥락창·환각이 생기는 자리", "생성형 AI가 잘하는 일과 못하는 일의 경계", "업무에 붙일 때의 검수 기준"],
  basis: "서울대 AIED 4기 — AI 교육 전문가 과정",
  proof: { label: "교육 이수 기록", href: "career.html#cv-snu-aied" } },
{ id: "lec-02", n: "02", track: "foundation", color: "var(--lilac)", Icon: Sparkle,
  title: "프롬프트 엔지니어링 — 문장이 아니라 구조로",
  lead: "좋은 프롬프트는 잘 쓴 문장이 아니라 잘 설계된 구조입니다.",
  who: "전략 · 마케팅 · 사무 실무자",
  hours: "3시간(실습 포함)",
  modules: ["역할·제약·예시·출력형식의 네 기둥", "재사용 가능한 프롬프트 템플릿 설계", "평가와 개선 루프 만들기"],
  basis: "서울대 AIED 4기 — 구조화된 프롬프트 아키텍처",
  proof: { label: "브랜드 필름 적용 사례", href: "#ed-02" } },
{ id: "lec-03", n: "03", track: "foundation", color: "var(--apple)", Icon: Code,
  title: "바이브 코딩 — 코드를 몰라도 만들고 배포하기",
  lead: "아이디어에서 배포까지, AI와 대화하며 실제 도구를 완성하는 과정입니다.",
  who: "비개발 직군 · 사내 도구를 직접 만들고 싶은 실무자",
  hours: "4시간(제작 실습)",
  modules: ["요구사항을 AI가 이해하는 단위로 쪼개기", "고쳐가며 만드는 반복 루프와 검증", "Vercel 배포와 운영 감각"],
  basis: "SSAFY 13기 — 소프트웨어 아키텍처 실무 프로젝트",
  proof: { label: "직접 배포한 대시보드", href: "#ed-05" } },
{ id: "lec-04", n: "04", track: "foundation", color: "var(--pink)", Icon: Cpu,
  title: "하네스 엔지니어링 — 에이전트에 손과 발을 달기",
  lead: "모델 자체보다, 모델에 무엇을 쥐여주느냐가 결과를 가릅니다.",
  who: "사내 자동화를 설계하는 실무자 · 개발 인접 직군",
  hours: "4시간",
  modules: ["도구 연결과 권한 경계 설계", "맥락 주입과 실패 시 폴백 설계", "사람이 승인해야 할 지점 정하기"],
  basis: "업무도구 API 연동 · 사내 자동화 경험",
  proof: { label: "법률 AI 전환 개요", href: "#ax-desk" } },

/* ---- Track B — 도메인 적용 ---- */
{ id: "lec-05", n: "05", track: "domain", color: "var(--sky)", Icon: BarChart,
  title: "실무자를 위한 전략 컨설팅 AI",
  lead: "반복 업무를 진단하고, 무엇을 자동화할지 정하는 기준을 세웁니다.",
  who: "백오피스 · 전략 · 전문직 사무소 실무자",
  hours: "3시간 / 6시간(실습 포함)",
  modules: ["업무 흐름 진단과 병목 찾기", "자동화 우선순위 매트릭스", "사람이 남아야 할 판단의 자리"],
  basis: "법률 실무 — 송무·사무 프로세스 혁신",
  proof: { label: "법률 AI 전환 개요", href: "#ax-desk" } },
{ id: "lec-06", n: "06", track: "domain", color: "var(--apple)", Icon: BarChart,
  title: "공공데이터로 시장을 읽는 법",
  lead: "공개된 데이터를 의사결정이 가능한 화면으로 바꾸는 과정을 처음부터 끝까지 다룹니다.",
  who: "부동산 · 마케팅 · 정비사업 데이터 담당자",
  hours: "4시간(대시보드 실습)",
  modules: ["공공데이터 API 수집 설계", "나란히 놓아야 의미가 생기는 지표", "배포와 갱신 자동화"],
  basis: "KREMA 3기 — AI 기반 부동산 시장 데이터 분석",
  proof: { label: "청약 인사이트 대시보드", href: "#ed-05" } },
{ id: "lec-07", n: "07", track: "domain", color: "var(--lilac)", Icon: Sparkle,
  title: "생성형 AI 브랜드 필름 제작",
  lead: "프롬프트 구조로 영상을 만들고, 톤을 지키는 판단은 사람이 합니다.",
  who: "마케팅 · 홍보 · 브랜드 담당자",
  hours: "3시간(제작 실습)",
  modules: ["영상 프롬프트 아키텍처", "영상·내레이션·사운드 결합", "브랜드 톤 검수 기준"],
  basis: "KREMA 3기 — 매체별 디지털 마케팅 전략",
  proof: { label: "르엘 성수 브랜드 필름", href: "#ed-02" } },
{ id: "lec-08", n: "08", track: "domain", color: "var(--pink)", Icon: Newspaper,
  title: "제도의 언어를 대중의 언어로",
  lead: "전문적인 내용이 닿지 않으면 없는 것과 같습니다. 전달의 문법을 다룹니다.",
  who: "공공기관 · 청년 조직 · 협회",
  hours: "2시간",
  modules: ["대상에 맞춘 메시지 재구성", "카드뉴스·영상 포맷 설계", "정책 제안으로 잇는 커뮤니케이션"],
  basis: "서울시민기자단 · 연합뉴스TV · 청년 정책 거버넌스",
  proof: { label: "지방선거 카드뉴스", href: "#ed-01" } },

/* ---- Track C — 부동산 · 자산관리 ---- */
{ id: "lec-09", n: "09", track: "realestate", color: "var(--apple)", Icon: Home,
  title: "부동산 자산관리 입문 — 임대수익을 숫자로 읽기",
  lead: "월세 합계가 아니라 순영업소득(NOI)으로 자산을 봅니다. 공실·경비·환원율 세 숫자로 설명하는 법을 익힙니다.",
  who: "임대인 · 자산관리 입문자 · 중개·분양 실무자",
  hours: "3시간(계산 실습)",
  modules: ["가능총수익 → 공실·대손 → 유효총수익", "운영경비와 NOI — 이자·감가상각을 빼지 않는 이유", "환원율 1%p가 자산가치를 바꾸는 폭"],
  basis: "감정평가사 필드워크 — 자산관리·리츠 직무 체험 설계",
  proof: { label: "부동산 직무 체험관", href: "#ed-10" } },
{ id: "lec-10", n: "10", track: "realestate", color: "var(--butter)", Icon: BarChart,
  title: "분양 마케팅과 광고 윤리 — 판매보다 신뢰",
  lead: "근거 없는 '확정'·'보장' 문구가 계약 분쟁이 되는 지점을 미리 막고, 상담을 데이터로 설계합니다.",
  who: "분양대행 · 시행사 마케팅 · 상담 실무자",
  hours: "3시간",
  modules: ["관찰과 주장 구분 — 입지·조망 문구 검수", "청약 가점·자격을 상담에서 다시 계산하는 법", "채널별 예산과 상담 전환 설계"],
  basis: "분양대행자 자격 · KREMA 3기 부동산 마케팅 기획자 과정",
  proof: { label: "집캐치 청약 추천 서비스", href: "#ed-09" } },
{ id: "lec-11", n: "11", track: "realestate", color: "var(--sky)", Icon: Scale,
  title: "전세·임대차 안전 점검 — 계약 전에 확인할 것",
  lead: "대항력·확정일자·등기부를 잔금일 기준으로 다시 확인하는 절차를 익힙니다. 법률 자문이 아닌 점검 교육입니다.",
  who: "사회초년생 · 청년 임차인 · 중개 보조 실무자",
  hours: "2시간",
  modules: ["대항력과 우선변제권이 생기는 시점", "등기사항증명서 갑구·을구 읽기", "잔금일 위험과 특약 문구"],
  basis: "법률 송무 실무 · 필드워크 공인중개사 트랙 설계",
  proof: { label: "전세 안전 점검 체험", href: "https://appraiser-fieldwork.vercel.app/" } },
{ id: "lec-12", n: "12", track: "realestate", color: "var(--pink)", Icon: MapPin,
  title: "개발·정비사업을 데이터로 읽기",
  lead: "용적률·사업수지를 공공데이터로 확인하고 보상 절차의 쟁점을 짚어, 사업성을 감이 아니라 숫자로 판단합니다.",
  who: "시행 · 정비사업 조합 실무 · 부동산 전략 담당자",
  hours: "4시간(데이터 실습)",
  modules: ["용적률·건폐율로 사업 규모 잡기", "분양가·공사비 민감도 분석", "보상 절차 읽기 — 감정평가 → 보상협의 → 재결"],
  basis: "법률 실무 자료 구조화 · 건국대 스마트건설",
  proof: { label: "법률 AI 전환 개요", href: "#ax-desk" } }];


const LECTURE_BASIS = [
["삼성청년SW·AI아카데미 13기", "소프트웨어 아키텍처와 AI 알고리즘을 실무 프로젝트로 학습. 홍보 앰배서더로 지원자 대상 커뮤니케이션도 수행했습니다."],
["서울대학교 AIED 4기", "AI 교육 전문가 과정에서 구조화된 프롬프트 아키텍처와 교수법을 체화했습니다."],
["한국부동산마케팅협회 3기", "AI 기반 시장 데이터 분석과 세그먼트 도출, 매체별 전략 수립을 익혔습니다."],
["배포된 결과물 8건", "강의 사례는 전부 직접 만들어 운영 중인 산출물입니다. 시연 가능한 화면으로 수업합니다."]];


const ARSENAL = [
["생성형 AI", ["GPT Image-2", "Suno AI", "ElevenLabs", "Veo 3", "Google Vids", "Hyperframe"]],
["데이터 · 개발", ["공공데이터 API", "GWS API", "React", "Vercel", "Prompt Architecture"]],
["도메인", ["BIM · 드론 측량", "송무 프로세스", "청약 · 부동산 데이터"]]];


const CREDS = [
{ name: "TESAT", ko: "경제이해력검증시험", by: "한국경제신문 주관" },
{ name: "OPIc IH", ko: "영어 말하기 (Intermediate High)", by: "ACTFL 공인 등급" },
{ name: "전기기능사", ko: "국가기술자격", by: "한국산업인력공단" },
{ name: "분양대행자", ko: "부동산 분양 실무 자격", by: "주택·상가 분양 대행" }];



const CASES = [
{ n: "01", title: "감정평가사 필드워크", tag: "3D 실지조사 시뮬레이션", feature: true,
  manual: "실지조사 절차와 감정평가·공간정보 관련 조문, 지목 28종을 교재로 읽고 외우던 학습.",
  auto: "3D로 옮긴 서울을 걸으며 의뢰 수임부터 등기촉탁까지 5단계를 직접 수행하고, 조문 카드와 지목을 장소에서 수집.",
  judge: "어떤 절차를 어떤 순서로 밟아야 평가가 성립하는지, 어느 조문을 어느 현장에 붙여야 기억되는지는 감정평가 실무를 알아야 설계할 수 있습니다." },
{ n: "02", title: "업무 메일 우선순위 분류", tag: "업무도구 연동 · 1차 분류",
  manual: "담당자가 메일함을 직접 확인하며 사안의 우선순위를 판단하던 업무.",
  auto: "메일이 들어오면 자동으로 모아 급한 순서대로 1차 분류.",
  judge: "무엇을 리스크로 볼지 정하는 건 결국 사람 몫이고, 그 기준은 법무 감각에서 나옵니다." }];


function Composite() {
  const ref = useReveal();
  const bandRef = useReveal();
  return (/*#__PURE__*/
    React.createElement(React.Fragment, null, /*#__PURE__*/
    React.createElement("section", { id: "composite", ref: ref, style: { position: "relative", padding: "clamp(80px,12vw,150px) 0 clamp(80px,10vw,120px)" } }, /*#__PURE__*/
    React.createElement("div", { className: "speckle", style: { opacity: .2 } }), /*#__PURE__*/
    React.createElement("div", { className: "wrap", style: { position: "relative", zIndex: 1 } }, /*#__PURE__*/
    React.createElement(SectionHead, { no: "02 \uC5ED\uB7C9 \uAD6C\uC870", ko: "\uC5EC\uC12F \uCD95\uC73C\uB85C \uBCF4\uB294 \uC5ED\uB7C9 \uC9C0\uB3C4", en: "Six-Axis Capability Map",
      lead: "\uAF2D\uC9D3\uC810\uC744 \uACE0\uB974\uBA74 \uD575\uC2EC \uD55C \uC904 \xB7 \uB300\uD45C \uC2E4\uC801 2\uAC1C \xB7 \uAD00\uB828 \uC790\uACA9\uACFC \uAD50\uC721\uB9CC \uBCF4\uC785\uB2C8\uB2E4." }), /*#__PURE__*/
    React.createElement(HexMap, null), /*#__PURE__*/

    React.createElement("div", { className: "folds reveal" }, /*#__PURE__*/
    React.createElement("details", { className: "arsenal fold", id: "arsenal" }, /*#__PURE__*/
    React.createElement("summary", null, /*#__PURE__*/
    React.createElement("span", { className: "fold__t" }, /*#__PURE__*/
    React.createElement("span", { className: "eyebrow font-ko" }, "\uC4F0\uB294 \uB3C4\uAD6C"), /*#__PURE__*/
    React.createElement("strong", { className: "font-ko" }, "\uC2E4\uBB34\uC5D0\uC11C \uB2E4\uB8E8\uB294 \uB3C4\uAD6C")
    ), /*#__PURE__*/
    React.createElement("i", { className: "fold__icon", "aria-hidden": "true" })
    ), /*#__PURE__*/
    React.createElement("div", { className: "fold__body" },
    ARSENAL.map(([label, tools]) => /*#__PURE__*/
    React.createElement("div", { key: label, className: "arsenal__row" }, /*#__PURE__*/
    React.createElement("span", { className: "arsenal__label font-ko" }, label), /*#__PURE__*/
    React.createElement("div", { className: "arsenal__chips font-sans" },
    tools.map((t) => /*#__PURE__*/React.createElement("span", { key: t }, t))
    )
    )
    )
    )
    ), /*#__PURE__*/

    React.createElement("details", { className: "creds fold", id: "credentials" }, /*#__PURE__*/
    React.createElement("summary", null, /*#__PURE__*/
    React.createElement("span", { className: "fold__t" }, /*#__PURE__*/
    React.createElement("span", { className: "eyebrow font-ko" }, "\uC790\uACA9 \xB7 \uC778\uC99D"), /*#__PURE__*/
    React.createElement("strong", { className: "font-ko" }, "\uBCF4\uC720 \uC790\uACA9 ", /*#__PURE__*/React.createElement("em", null, CREDS.length, "\uAC74"))
    ), /*#__PURE__*/
    React.createElement("i", { className: "fold__icon", "aria-hidden": "true" })
    ), /*#__PURE__*/
    React.createElement("div", { className: "fold__body" }, /*#__PURE__*/
    React.createElement("div", { className: "creds__grid" },
    CREDS.map((c) => /*#__PURE__*/
    React.createElement("div", { key: c.name, id: "cred-" + c.name.toLowerCase().replace(/[^a-z0-9가-힣]+/g, "-"), className: "cred" }, /*#__PURE__*/
    React.createElement("span", { className: "cred__name font-serif" }, c.name), /*#__PURE__*/
    React.createElement("span", { className: "cred__ko font-ko" }, c.ko), /*#__PURE__*/
    React.createElement("span", { className: "cred__by font-sans" }, c.by)
    )
    )
    )
    )
    )
    )

    )
    ), /*#__PURE__*/

    React.createElement("section", { className: "whyc", ref: bandRef }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement("div", { className: "menu-rule reveal", style: { marginBottom: 26 } }, /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/
    React.createElement("p", { className: "whyc__k font-ko reveal" }, "\uC804\uB7B5 \uD310\uB2E8\uC758 \uAE30\uB85D"), /*#__PURE__*/

    React.createElement("h2", { className: "whyc__lead font-myeongjo reveal" }, "AI\uAC00 \uB2F5\uC744 \uB9CC\uB4DC\uB294 \uC2DC\uB300,", /*#__PURE__*/
    React.createElement("br", null), /*#__PURE__*/
    React.createElement("em", null, "\uBB34\uC5C7\uC744 \uBB3C\uC744\uC9C0 \uACB0\uC815\uD558\uB294 \uC0AC\uB78C\uC774 \uB418\uACA0\uC2B5\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("p", { className: "whyc__en font-myeongjo reveal" }, "\uC2E4\uD589\uC740 \uAE30\uC220\uB85C, \uBC29\uD5A5\uC740 \uD310\uB2E8\uC73C\uB85C."), /*#__PURE__*/

    React.createElement("p", { className: "whyc__intro font-ko reveal" }, "\uC2DC\uC2A4\uD15C\uC740 \uBD84\uC11D\uACFC \uC2E4\uD589\uC744 \uB3D5\uC2B5\uB2C8\uB2E4. \uADF8\uB7EC\uB098 \uACB0\uACFC\uAC00 \uD070 \uACB0\uC815 \u2014 \uBB34\uC5C7\uC744 \uBB38\uC81C\uB85C \uC0BC\uC744\uC9C0, \uC774\uD574\uAD00\uACC4\uAC00 \uBD80\uB52A\uCE60 \uB54C \uBB34\uC5C7\uC744 \uC55E\uC138\uC6B8\uC9C0, \uC5B4\uB5A4 \uC704\uD5D8\uC744 \uBC1B\uC544\uB4E4\uC77C\uC9C0 \u2014 \uC740 \uADF8 \uACB0\uC815\uC5D0 \uCC45\uC784\uC9C0\uB294 \uC0AC\uB78C\uC774 \uB0B4\uB9BD\uB2C8\uB2E4. \uC9C1\uC811 \uB9CC\uB4E0 \uB450 \uC2DC\uC2A4\uD15C\uC5D0\uC11C \uADF8 \uACBD\uACC4\uAC00 \uC5B4\uB514\uC778\uC9C0 \uD655\uC778\uD588\uC2B5\uB2C8\uB2E4."


    ), /*#__PURE__*/

    React.createElement("div", { className: "wcases" },
    CASES.map((c, i) => /*#__PURE__*/
    React.createElement("article", { key: c.n, className: "wcase reveal" + (c.feature ? " wcase--feature" : ""), style: { transitionDelay: `${i * 80}ms` } }, /*#__PURE__*/
    React.createElement("div", { className: "wcase__head" }, /*#__PURE__*/
    React.createElement("span", { className: "wcase__n font-serif" }, "\uC0AC\uB840 ", c.n), /*#__PURE__*/
    React.createElement("h3", { className: "wcase__t font-ko" }, c.title),
    c.feature && /*#__PURE__*/React.createElement("span", { className: "wcase__badge font-sans" }, "\uB300\uD45C \xB7 \uAC10\uC815\uD3C9\uAC00"), /*#__PURE__*/
    React.createElement("span", { className: "wcase__tag font-sans" }, c.tag)
    ), /*#__PURE__*/
    React.createElement("div", { className: "wcase__flow" }, /*#__PURE__*/
    React.createElement("div", { className: "wcase__cell" }, /*#__PURE__*/
    React.createElement("span", { className: "wcase__lbl font-ko" }, "\uAE30\uC874 \uBC29\uC2DD"), /*#__PURE__*/
    React.createElement("p", { className: "font-ko" }, c.manual)
    ), /*#__PURE__*/
    React.createElement("div", { className: "wcase__cell wcase__cell--auto" }, /*#__PURE__*/
    React.createElement("span", { className: "wcase__lbl font-ko" }, "AI \uC801\uC6A9"), /*#__PURE__*/
    React.createElement("p", { className: "font-ko" }, c.auto)
    ), /*#__PURE__*/
    React.createElement("div", { className: "wcase__cell wcase__cell--judge" }, /*#__PURE__*/
    React.createElement("span", { className: "wcase__lbl font-ko" }, "\uC804\uB7B5 \uD310\uB2E8"), /*#__PURE__*/
    React.createElement("p", { className: "font-ko" }, c.judge)
    )
    ),
    c.feature && /*#__PURE__*/React.createElement(FieldworkStrip, null)
    )
    )
    ), /*#__PURE__*/

    React.createElement("p", { className: "whyc__closesub font-ko reveal" }, "\uB450 \uACBD\uC6B0 \uBAA8\uB450 \uB3C4\uAD6C\uAC00 \uB9E1\uC740 \uC77C\uC740 \uBE68\uB77C\uC84C\uACE0, \uAE30\uC900\uC744 \uC815\uD558\uB294 \uC77C\uC740 \uC0AC\uB78C\uC5D0\uAC8C \uB0A8\uC558\uC2B5\uB2C8\uB2E4. \uADF8 \uAE30\uC900\uC744 \uC138\uC6B0\uACE0 \uC2E4\uD589\uAE4C\uC9C0 \uC62E\uAE30\uB294 \uAC83\uC774 \uC81C \uC77C\uC785\uB2C8\uB2E4."

    )
    )
    )
    ));

}

/* ---- 필드워크 체험 스트립 (게임 인게임 화면) ---- */
const FIELDWORK_SHOTS = [
{ img: "fw-gwanghwamun", label: "실지조사", cap: "광화문·세종대로를 직접 걷는다" },
{ img: "fw-street", label: "서울 실측 공간", cap: "종로에서 강남까지, 실제 시간과 햇빛" },
{ img: "fw-map", label: "사건 지도", cap: "의뢰·업무 장소·수집 대상을 한 화면에" },
{ img: "fw-phone", label: "업무용 단말", cap: "내 의뢰 · 사건 파일 · 법령 검색" }];

const FIELDWORK_ITEMS = ["실지조사 5단계", "조문 카드 24장", "지목 도감 28종", "실무 퀴즈 · 기출"];

function FieldworkStrip() {
  return (/*#__PURE__*/
    React.createElement("div", { className: "fw reveal" }, /*#__PURE__*/
    React.createElement("div", { className: "fw__head" }, /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/
    React.createElement("p", { className: "eyebrow fw__eyebrow font-ko" }, "\uC9C1\uC811 \uB9CC\uB4E0 \uAC83\uC744 \uC9C1\uC811 \uD574 \uBCF4\uAE30"), /*#__PURE__*/
    React.createElement("h3", { className: "fw__title font-ko" }, "\uC77D\uB294 \uB300\uC2E0 \uAC78\uC5B4\uC11C \uC775\uD788\uB294 \uAC10\uC815\uD3C9\uAC00 \uD544\uB4DC\uC6CC\uD06C"), /*#__PURE__*/
    React.createElement("p", { className: "fw__sub font-ko" }, "\uAC10\uC815\uD3C9\uAC00 \uC2E4\uBB34\uB97C \uADF8\uB300\uB85C \uC62E\uACBC\uC2B5\uB2C8\uB2E4. \uC808\uCC28\uB97C \uC124\uBA85\uD558\uB294 \uB300\uC2E0 \uC808\uCC28\uB97C \uAC77\uAC8C \uB9CC\uB4E4\uC5C8\uC2B5\uB2C8\uB2E4."

    )
    ), /*#__PURE__*/
    React.createElement("a", { className: "fw__cta font-sans", href: "https://appraiser-fieldwork.vercel.app/", target: "_blank", rel: "noopener noreferrer" }, "\uC9C0\uAE08 \uCCB4\uD5D8\uD558\uAE30 ", /*#__PURE__*/
    React.createElement(ArrowUpRight, { size: 16 })
    )
    ), /*#__PURE__*/

    React.createElement("div", { className: "fw__items font-sans" },
    FIELDWORK_ITEMS.map((t) => /*#__PURE__*/React.createElement("span", { key: t }, t))
    ), /*#__PURE__*/

    React.createElement("div", { className: "fw__grid" },
    FIELDWORK_SHOTS.map((s) => /*#__PURE__*/
    React.createElement("a", { key: s.img, className: "fw__shot", href: "https://appraiser-fieldwork.vercel.app/", target: "_blank", rel: "noopener noreferrer" }, /*#__PURE__*/
    React.createElement(Pic, { name: s.img, fallback: `images/${s.img}-700.jpg`,
      sizes: "(max-width: 560px) 88vw, (max-width: 980px) 44vw, 24vw",
      alt: `감정평가사 필드워크 인게임 화면 — ${s.label}: ${s.cap}`,
      width: "700", height: "359", loading: "lazy" }), /*#__PURE__*/
    React.createElement("span", { className: "fw__label font-ko" }, s.label), /*#__PURE__*/
    React.createElement("span", { className: "fw__cap font-ko" }, s.cap)
    )
    )
    )
    ));

}

/* ============================================================ TRAJECTORY */
const TRAJECTORY = [
{ id: "tl-lawfirm", group: "work", year: "2026", tag: "계약직", color: "var(--sky)", title: "법무법인 전략기획실 — 사원 (2026. 6 – 12)",
  desc: "", proof: "cases.html", proofLabel: "실무 사례 개요",
  /* V33 — 기관 이력서 서식(개조식 · 표). 소속은 글이 아니라 사진(공식 프로필 · 간담회 명패)으로 표기 — 사진 게재는 법무법인 동의 */
  org: {
    rows: [
    ["기관명", "법무법인 — 소속 표기는 사진 참조"],
    ["근무 기간", "2026. 6. – 2026. 12. (계약 만료)"],
    ["부서 · 직위", "전략기획실 · 사원"],
    ["담당 업무", [[0, "법률 AI 전환(AX) 기획 · 구축 — 법률 AX 3종 공식 도입"], [0, "반복 운영 업무 자동화"], [0, "실무 데이터 수집 · 구조화 · 분석"]]]],

    figs: [
    ["profile-yubin-450.jpg", "images/profile-yubin.jpg", "소속 표기 ① 재직 당시 공식 프로필", "법무법인 로고를 배경으로 한 김유빈 공식 프로필 사진"],
    ["affil-nameplate.jpg", "images/affil-nameplate.jpg", "소속 표기 ② 재정경제부 제1차관 청년 간담회 좌석 명패 · 2026. 10. 27.", "간담회 좌석에 놓인 김유빈 명패"]]

  } },
{ id: "tl-rei-day", group: "public", year: "2026", color: "var(--pink)", title: "제11회 부동산산업의 날 — KREMA 홍보부스 집캐치 발표 · 시연 · 내빈 응대",
  desc: "한국부동산경제단체연합회가 주최하고 한국공인중개사협회가 주관한 제11회 부동산산업의 날(2026. 11. 11 · 서울 강남구 건설회관)에서 한국부동산마케팅협회(KREMA) 홍보부스에 참여해 직접 개발한 집캐치를 발표 · 시연하고 내빈을 응대했습니다. 한국경제 · 중앙일보가 이날 집캐치를 실명으로 소개했습니다", proof: "gallery.html#rei-day", proofLabel: "행사 현장 보기" },
{ id: "tl-seoripul-reporter", group: "public", year: "2026", color: "var(--sky)", title: "서초구 제5기 서리풀기자단 — 취재 · 기사 작성",
  desc: "2026년 제5기 서리풀기자단으로 지역의 공간 · 문화 현장을 취재하고, 서초구 소식지 2026년 11월호에 공동 기명으로 기사가 실렸습니다(서리풀 아트테리어 · 루이스폴센 · 두성종이). 구민 기자단 활동이며 서울시민기자단과 별개입니다.", proof: "gallery.html#seoripul-reporter", proofLabel: "소식지 지면 보기" },
{ id: "tl-moef-youth", group: "public", year: "2026", color: "var(--sky)", title: "재정경제부 제1차관 청년 현장방문 및 간담회 참석",
  desc: "권대영 재정경제부 제1차관이 서울 마포구 창업기업 지원시설 SVC Seoul에서 연 청년 현장방문 및 간담회(2026. 10. 27)에 참석했습니다. 차관 취임 후 첫 현장 행보로 마련된 자리로, 대학생 · 창업가 · 직장인 청년들이 주거 · 일자리 · 서민금융 등 3대 사회정책에 대한 현장 의견을 전했습니다.", proof: "gallery.html#moef-youth", proofLabel: "간담회 현장 보기" },
{ id: "tl-gender-forum", group: "public", year: "2026", color: "var(--apple)", title: "성평등가족부 제2차 청년세대 성별균형 공개형 공론장 〈모두의 성평등〉 참석",
  desc: "‘청년이 생각하는 성평등정책, 어디까지?’를 주제로 연세대 백양누리 그랜드볼룸에서 열린 공개형 공론장(2026. 10. 25)에 참석해 청년 세대의 시각으로 정책 토론에 함께했고, 현장에서 성평등가족부 장관과 함께했습니다.", proof: "gallery.html#gender-forum", proofLabel: "공론장 현장 보기" },
{ id: "tl-dyl", group: "public", year: "2026", color: "var(--sky)", title: "2026 민주청년지도자 양성과정 7기 수료",
  desc: "민주연구원이 주최·주관하는 2026 민주청년지도자 양성과정에 입학(2026. 10. 24)해 12월 13일까지 정책·리더십 과정을 마치고 7기로 수료했습니다. 입학식에서 김민석 당대표·강득구 민주연구원장과 함께했고, 이광재 예산결산특별위원장의 특강에서 직접 질문했으며, 박홍근 기획예산처 장관과도 현장에서 함께했습니다. 11월 14일 질의 · 발표 세션에서 마이크를 잡고 발언했고, 강득구 민주연구원장 · 김경수 청와대 정무특보, 하정우 부위원장과 함께했습니다. 12월 6일 국회의원회관 정책발표회에서 정책 제안 〈동네문화 UP — 노후 동주민센터 수직 증·개축과 생활권 복합문화센터 확충〉을 발표했고, 12월 13일 수료식에서 민주연구원장 명의 수료증을 받았습니다.", proof: "gallery.html#dyl-1206", proofLabel: "정책발표회 · 수료식 현장 보기" },
{ id: "tl-zipconomy", group: "public", year: "2026", color: "var(--butter)", title: "한경 집코노미 박람회 2026 — KREMA AI 전시관 서비스 시연·발표",
  desc: "코엑스 D홀 KREMA AI 전시관 C-10 부스에서 청약·공공임대 맞춤 추천 서비스 집캐치와 3D 감정평가 필드워크를 소개하고, 제작 배경과 작동 방식을 설명하며 관람객 질문에 답했습니다.", proof: "gallery.html#zipconomy", proofLabel: "박람회 현장 보기" },
{ id: "tl-national-debate", group: "public", year: "2026", color: "var(--apple)", title: "국민통합위원회 2026 국민 대토론회 — 자산분과 정책 제안 발표 · 참여 팀 중 1위",
  desc: "〈2026 세대·젠더 분야 현장형 국민대화 국민 대토론회〉(2026. 9. 29 · aT센터) 자산 분야 트랙에서 청년 미래배당펀드팀으로 ‘청년 초과세수 미래배당펀드’를 제안·발표. 일회성으로 소진되는 초과세수를 청년 세대가 함께 불리는 자산으로 전환하는 구조를 설계하고, 제안서 · 발표자료를 만들어 본무대에서 발표했습니다(자산분과 참여 팀 중 1위). 제안이며 정책 채택이 아닙니다." },
{ id: "tl-youth-day", group: "public", year: "2026", color: "var(--sky)", title: "청와대 대통령 주관 청년의날 행사 참석",
  desc: "대통령이 주관한 청년의날 기념행사에 청년 대표로 초청되어 참석. 청년 정책의 방향과 현장의 과제를 국정 최고 의사결정 단위에서 직접 청취하고 교류.", proof: "gallery.html#youth-day", proofLabel: "대통령 주관 행사 현장 사진 보기" },
{ id: "tl-value-design", group: "public", year: "2026", color: "var(--sky)", title: "서초구 가치디자인단 위촉",
  desc: "서초구청 위촉식(2026. 9. 18)을 거쳐 가치디자인단으로 위촉되어 구정 현장 활동에 참여하고 있습니다." },
{ id: "tl-seoul-pledge", group: "public", year: "2026", color: "var(--sky)", title: "민선 9기 서울시장 공약평가단 활동",
  desc: "민선 9기 서울시장 공약평가단으로 활동했습니다. 시민의 자리에서 공약을 검토하는 참여 활동이며, 평가 결과나 정책 결정 권한을 뜻하지 않습니다." },
{ id: "tl-seocho", group: "public", year: "2026", color: "var(--apple)", title: "서초청년네트워크 9기 운영위원회 부위원장",
  desc: "서초구 청년 정책 거버넌스의 운영위원회 부위원장으로서 분과 의제 설정과 위원회 운영을 총괄하고, 현장의 목소리를 제도로 잇는 민관 협력을 주도." },
{ id: "tl-acrc-panel", group: "public", year: "2026", color: "var(--sky)", title: "국민권익위원회 청년정책 패널 활동",
  desc: "국민권익위원회 청년정책 패널로 활동하며, 청년의 시각에서 정책 과제에 의견을 내고 있습니다." },
{ id: "tl-youth-panel", group: "public", year: "2026", color: "var(--pink)", title: "국무조정실 온라인 청년참여단 활동",
  desc: "국무조정실 온라인 청년참여단으로서 청년 정책 과제에 대한 의견 수렴과 정책 제안에 참여하며, 온라인 공론장을 통해 청년 세대의 목소리를 정부 정책 과정에 전달." },
{ id: "tl-myongji", group: "edu", year: "2026", color: "var(--apple)", title: "명지대학교 AI 데이터 매니지먼트 과정 — 트랙 1·2·3·4 전 과정 수료 · 그랜드마스터 배지",
  desc: "AI 데이터 매니지먼트 과정의 네 개 트랙을 모두 수료해, 전 과정을 마친 수강생에게 주는 그랜드마스터 배지를 받았습니다." },
{ id: "tl-konkuk", group: "edu", year: "2026", color: "var(--butter)", title: "건국대학교 × 한국건설기술인협회 — 2026 스마트건설기술교육 이수 (2026. 6. 29 – 7. 3 · 5일 35시간)",
  desc: "건국대학교 대학일자리플러스사업단과 한국건설기술인협회가 함께 연 프로그램에서 BIM · 스마트 건설안전 · 드론 · 건설로봇을 현업 전문가와 연구자에게 배웠습니다. 건설산업의 데이터와 현장 기술을 이해하기 위한 교육이며, 법정 건설기술인 의무교육이 아닙니다." },
{ id: "tl-seoul-press", group: "public", year: "2026", color: "var(--apple)", title: "서울시민기자단 취재기자 활동",
  desc: "공공 영역의 미디어 콘텐츠를 구성·편집하고 시정(市政) 현안을 분석하여 정책 제안 과정에 참여." },
{ id: "tl-fintech", group: "edu", year: "2026", color: "var(--lilac)", title: "서울 핀테크 아카데미 14기 수료 (2026. 11. 7)",
  desc: "서울특별시와 금융 교육기관이 협약해 운영하고 금융투자협회 금융투자교육원이 진행하는 핀테크 전문교육을 약 11주 동안 금 · 토요일에 이어 들었습니다. 금융 · 디지털 서비스의 구조와 산업을 이해하는 범위를 넓힌 과정입니다." },
{ id: "tl-krema", group: "edu", year: "2026", color: "var(--pink)", title: "한국부동산마케팅협회 (KREMA) — AI 마케팅 기획자 양성 과정 3기 수료 · 월례 세미나",
  desc: "부동산 시장 데이터 분석과 표적 세그먼트 도출, 매체별 디지털 마케팅 전략과 자동화 설계를 배웠습니다. 수료 뒤에도 협회의 월례 세미나에 매달 빠짐없이 참석하며 배움을 잇고 있습니다.",
  sub: [
  ["tl-krema-intern", "AI 마케팅 기획자 양성 과정 3기 수료", "2026. 4 – 6", "서울시 매력일자리 3기 교육생으로 참여했습니다(교육과정 · 경력 아님). 수료 후 회원사 매칭으로 실무에 진출했습니다."],
  ["tl-claude-rag", "‘클로드 코드로 완성하는 상담 RAG 챗봇 구축’ 실습 이수", "2026. 7. 25 · 1일 6시간", "문서 검색 · 벡터 DB · 서버리스 RAG API · 상담 화면을 하나로 잇는 구축 실습입니다."],
  ["tl-krema-seminar", "KREMA 월례 세미나", "매월 · 빠짐없이 참석", "협회가 매달 여는 세미나에 꾸준히 참석해 업계의 흐름을 따라가고 있습니다."],
  ["tl-krema-coal", "〈2026 사랑의 연탄 나눔〉 참여", "2026. 12. 1 · 서울 노원구", "협회 회원들과 함께 연탄 3,000장을 골목 가정에 직접 날랐습니다(한국부동산분석학회 · 밥상공동체 연탄은행 공동)."]]
},
{ id: "tl-snu-aied", group: "edu", year: "2026", color: "var(--sky)", title: "서울대학교 AI 교육 전문가 과정 (AIED) 4기 수료",
  desc: "인공지능 메커니즘의 비즈니스 도메인 최적화 적용, 구조화된 프롬프트 엔지니어링 아키텍처의 이해와 교수법 체화." },
{ id: "tl-ssafy", group: "edu", year: "2025", color: "var(--lilac)", title: "삼성청년SW·AI아카데미(SSAFY) 13기 이수",
  desc: "소프트웨어 아키텍처와 인공지능 알고리즘을 실무 프로젝트 중심으로 학습하여 엔지니어링 역량을 내재화." },
{ id: "tl-ssafy-ambassador", group: "public", year: "2024", color: "var(--apple)", title: "삼성청년SW·AI아카데미(SSAFY) 홍보 앰배서더 활동",
  desc: "SSAFY 공식 홍보 앰배서더로 교육 과정과 성과를 콘텐츠로 알리고, 지원자 대상 커뮤니케이션과 대외 홍보 활동을 수행." },
{ id: "tl-army-startup", group: "honor", year: "2023", color: "var(--pink)", title: "육군창업경진대회 · 강원열린군대 창업프로그램 2군단장상 수상", proof: "gallery.html#cred-award-2023",
  desc: "軍·官·學 주관 2023 강원열린군대 스타트업 프로그램 성취도평가에서 팀 Home_Ally로 2위 입상(2023. 12. 31). HVAC 기술에 기반한 리스크 관리 아이디어를 제안하고, 비즈니스 모델의 타당성을 공식 심사에서 검증." },
{ id: "tl-army-training", group: "honor", year: "2023", color: "var(--sky)", title: "육군훈련소 최우수 분대 선정 · 훈련소장 상장 수상", proof: "gallery.html#cred-army-training-2023",
  desc: "기초군사훈련 과정에서 분대의 통솔과 임무 수행 성과를 인정받아 최우수 분대로 선정되었으며, 육군훈련소장(소장)의 상장을 수상." },
{ id: "tl-army-signal", group: "honor", year: "2022", color: "var(--lilac)", title: "육군정보통신학교장 상장 수상",
  desc: "軍 특성화고 현장실습 기간 중 희생정신과 학업성적 우수로 타의 모범이 되어 육군정보통신학교장(준장)으로부터 상장을 수상(2022. 7. 1, 제183호)." },
{ id: "tl-vattenfall", group: "work", year: "2022", tag: "인턴십", color: "var(--butter)", title: "독일 Vattenfall Wärme Berlin AG 기술교육부서 인턴십 (2022. 10. 4 ~ 11. 21)",
  desc: "독일 베를린 소재 Vattenfall Wärme Berlin AG 기술교육부서(Technical Training Department)에서 전기공학 · 배선 · 보호설비 · 기술기준 관련 실습에 참여했습니다. 2022년 11월 발급된 추천서에는 업무의 신뢰성, 성실한 수행과 팀워크에 대한 긍정적인 평가가 담겨 있습니다. 정규직 재직이 아닌 인턴십이며, 회사명은 2022년 당시 기준입니다.", proof: "career.html#cv-vattenfall", proofLabel: "인턴십 상세 · 증빙 요약" },
{ id: "tl-osz-tiem", group: "edu", year: "2022", color: "var(--butter)", title: "독일 OSZ TIEM 전기기술 · 직업교육 참여 (2022. 9. 6 ~ 9. 30)",
  desc: "독일 베를린 OSZ TIEM(Technische Informatik, Industrieelektronik und Energiemanagement)에서 전기공학 · 기술실습과 독일어 · 영어, 수학, 경제 · 사회 분야 수업에 참여했습니다. 교육 참여 증명서에는 과제 수행과 교육 현장에서의 성실한 태도에 대한 긍정적인 평가가 기재돼 있습니다. 학위 · 자격이 아닌 교육 참여 증명입니다.", proof: "gallery.html#germany-2022", proofLabel: "베를린 2022 기록 보기" }];


/* 현장 일지 — 청와대 청년의날 다음 장. 날짜 도장으로 잇는다 (성평등 공론장은 대외활동 목록에만) */
const DIARY = [
{ id: "rei-day", date: "11.11", day: "수", tone: "brick", chip: "집캐치 발표 · 내빈 응대",
  eyebrow: "현장 일지 — 2026. 11. 11", title: "제11회 부동산산업의 날 — KREMA 홍보부스 집캐치 발표 · 시연 · 내빈 응대",
  body: "제11회 부동산산업의 날에서 한국부동산마케팅협회(KREMA) 홍보부스에 참여해, 직접 개발한 청약 · 공공임대 공고 탐색 서비스 집캐치를 발표 · 시연하고 찾아온 내빈을 응대했습니다. 한국경제 · 중앙일보가 이날 집캐치를 실명으로 소개했습니다. 보도에 따르면 국토교통부 관계자와 9개 부동산경제단체 대표, 프롭테크 기업인, 학계 전문가 등 400여 명이 참석했습니다.",
  quote: "새로운 가치, 함께하는 부동산! 변화와 혁신으로 미래를 열다!",
  facts: [["주최·주관", "한국부동산경제단체연합회 · 한국공인중개사협회"], ["후원", "국토교통부 · 한국부동산원 · 주택도시보증공사"], ["장소", "건설회관 · 서울 강남구"], ["역할", "KREMA 홍보부스 · 집캐치 발표 · 시연 · 내빈 응대"]],
  main: { name: "rei-day", alt: "김유빈 활동 기록 — 제11회 부동산산업의 날 포토월과 '11th 부동산산업의 날' 조형물 앞에서(2026. 11. 11 · 건설회관)", pos: "52% 50%", w: 1600, h: 900 },
  thumbs: [
  { name: "rei-day-booth", href: "gallery.html#g-rei-day-booth", alt: "김유빈 활동 기록 — 제11회 부동산산업의 날 한국부동산마케팅협회(KREMA) 07번 홍보부스 전경(2026. 11. 11 · 건설회관)", pos: "50% 28%" },
  { name: "rei-day-seminar", href: "gallery.html#g-rei-day-seminar", alt: "김유빈 활동 기록 — 제11회 부동산산업의 날 세미나 배너 ‘부동산산업 40년, 아날로그에서 AI로: 디지털 전환의 성과와 과제’(2026. 11. 11 13:00–17:00)", pos: "50% 30%" }],

  clips: [["한국경제 · 2026. 11. 11", "‘부동산산업의 날’ 43명 표창…마케팅협회, AI 인재 양성 성과 공개", "매력일자리에 참여한 청년 김유빈 씨는 청약홈과 LH 청약플러스의 청약·공공임대 모집공고를 지도에 모아 보여주는 ‘집캐치’를 선보였다.", "https://www.hankyung.com/article/202611110211i"],
  ["중앙일보 · 2026. 11. 11", "한국부동산마케팅협회 4명, ‘부동산산업의 날’ 국토부 장관 표창", "서울시 매력일자리 참여자 김유빈 씨가 개발한 ‘집캐치(ZIPCATCH)’도 소개됐다.", "https://www.joongang.co.kr/article/25477695"]],
  press: [["서울파이낸스 · 집캐치 소개", "https://www.seoulfn.com/news/articleView.html?idxno=642571"], ["헤럴드경제 · 행사", "https://biz.heraldcorp.com/article/10933818"]],
  href: "gallery.html#rei-day", cta: "현장 사진 · 보도 보기" },
{ id: "moef-youth", date: "10.27", day: "화", tone: "sage", chip: "간담회 참석",
  eyebrow: "현장 일지 — 2026. 10. 27", title: "재정경제부 제1차관 청년 현장방문 및 간담회",
  body: "권대영 재정경제부 제1차관의 취임 후 첫 현장 행보로 마련된 청년 간담회에 참석했습니다. 간담회에 앞서 SVC Seoul 입주 청년 창업기업의 AI 기반 주거지 탐색 · 공공사업 검색·매칭 서비스 시연 참관이 있었고, 대학생 · 창업가 · 직장인 청년들이 주거 · 일자리 · 서민금융에 대한 현장 의견을 전했습니다.",
  facts: [["주최", "재정경제부"], ["장소", "SVC Seoul · 서울 마포구"], ["함께", "권대영 재정경제부 제1차관 · 조영학 재정경제부 청년보좌역"], ["주제", "주거 · 일자리 · 서민금융"]],
  main: { name: "moef-group", alt: "김유빈 활동 기록 — 권대영 재정경제부 제1차관 청년 현장방문 및 간담회 단체 사진(2026. 10. 27 · SVC Seoul)", pos: "50% 45%", w: 1600, h: 777 },
  thumbs: [
  { name: "moef-tour", href: "gallery.html#g-moef-tour", alt: "김유빈 활동 기록 — SVC Seoul 입주 기업의 서비스 시연을 살펴보는 권대영 재정경제부 제1차관", pos: "40% 35%" },
  { name: "moef-talk", href: "gallery.html#g-moef-talk", alt: "김유빈 활동 기록 — 시연 현장에서 권대영 재정경제부 제1차관과 청년들", pos: "55% 35%" }],

  href: "gallery.html#moef-youth", cta: "간담회 사진 전체 보기" }];


function FieldDiary() {
  return (/*#__PURE__*/
    React.createElement("div", { className: "diary" }, /*#__PURE__*/
    React.createElement("p", { className: "diary__lead font-ko" }, /*#__PURE__*/React.createElement("span", { className: "diary__pulse", "aria-hidden": "true" }), "\uCCAD\uC640\uB300 \uCCAD\uB144\uC758\uB0A0, \uADF8\uB2E4\uC74C \uC7A5 \u2014 \uD604\uC7A5 \uC77C\uC9C0"),
    DIARY.map((d, i) => /*#__PURE__*/
    React.createElement("figure", { key: d.id, "data-cine": "pass", "data-tlx": "diary", className: "tl-feature diary__item reveal diary--" + d.tone + (i % 2 ? " diary__item--rev" : "") }, /*#__PURE__*/
    React.createElement("a", { className: "tl-feature__main diary__main", href: d.href }, /*#__PURE__*/
    React.createElement(Pic, { name: d.main.name, fallback: "images/" + d.main.name + ".jpg", sizes: "(max-width: 900px) 92vw, 52vw", alt: d.main.alt, loading: "lazy", width: d.main.w || 1200, height: d.main.h || 675, style: { objectPosition: d.main.pos } }), /*#__PURE__*/
    React.createElement("span", { className: "diary__stamp", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, d.date), /*#__PURE__*/React.createElement("i", { className: "font-sans" }, d.day, " \xB7 2026"))
    ), /*#__PURE__*/
    React.createElement("figcaption", { className: "tl-feature__body" }, /*#__PURE__*/
    React.createElement("p", { className: "eyebrow" }, d.eyebrow, " ", /*#__PURE__*/React.createElement("span", { className: "diary__chip font-sans" }, d.chip)), /*#__PURE__*/
    React.createElement("h3", { className: "font-ko" }, d.title),
    d.quote && /*#__PURE__*/React.createElement("p", { className: "diary__quote font-myeongjo" }, "\u201C", d.quote, "\u201D", /*#__PURE__*/React.createElement("span", { className: "font-sans" }, "\uD589\uC0AC \uC2AC\uB85C\uAC74")), /*#__PURE__*/
    React.createElement("p", { className: "font-ko" }, d.body), /*#__PURE__*/
    React.createElement("dl", { className: "diary__facts font-ko" },
    d.facts.map(([k, v]) => /*#__PURE__*/React.createElement("div", { key: k }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v)))
    ),
    d.thumbs.length > 0 && /*#__PURE__*/React.createElement("div", { className: "tl-feature__thumbs" + (d.thumbs.length === 2 ? " diary__thumbs--2" : "") },
    d.thumbs.map((t) => /*#__PURE__*/
    React.createElement("a", { key: t.name, href: t.href }, /*#__PURE__*/React.createElement(Pic, { name: t.name, fallback: "images/" + t.name + "-600.jpg", sizes: "(max-width: 900px) 30vw, 16vw", alt: t.alt, loading: "lazy", width: "600", height: "338", style: { objectPosition: t.pos } }))
    )
    ),
    d.clips && /*#__PURE__*/React.createElement("div", { className: "diary__clips" }, d.clips.map(([src, t, q, u]) => /*#__PURE__*/
    React.createElement("a", { key: u, className: "clip", href: u, target: "_blank", rel: "noreferrer" }, /*#__PURE__*/React.createElement("span", { className: "clip__src font-sans" }, src), /*#__PURE__*/React.createElement("b", { className: "clip__t font-ko" }, t), /*#__PURE__*/React.createElement("q", { className: "clip__q font-myeongjo" }, q))
    )),
    d.press && /*#__PURE__*/React.createElement("p", { className: "g-press diary__press font-sans" }, "\uBCF4\uB3C4 \xB7 ", d.press.map(([n, u], k) => /*#__PURE__*/React.createElement(React.Fragment, { key: u }, k ? " · " : "", /*#__PURE__*/React.createElement("a", { href: u, target: "_blank", rel: "noreferrer" }, n)))), /*#__PURE__*/
    React.createElement("p", { className: "tl-feature__credit font-sans" }, d.clips ? "현장 사진 · 보도 인용은 기사 원문의 한 문장" : "현장 사진"), /*#__PURE__*/
    React.createElement("a", { href: d.href, className: "btn btn--ghost" }, d.cta, " ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 14 }))
    )
    )
    )
    ));

}

/* 이력 그룹 — 핵심(실무·AI 교육 · 2022 독일 기술교육)은 펼쳐 두고, 대외활동·수상은 눌러서 본다 */
const TRAJ_GROUPS = [
{ key: "work", en: "Professional", ko: "실무 경력", open: true },
{ key: "edu", en: "AI · Data & Technical Education", ko: "AI · 데이터 · 기술 전문교육", open: true,
  order: ["tl-myongji", "tl-fintech", "tl-snu-aied", "tl-krema", "tl-konkuk", "tl-ssafy", "tl-osz-tiem"] },
{ key: "public", en: "Leadership & Public", ko: "리더십 · 대외활동", open: false },
{ key: "honor", en: "Honors", ko: "수상 · 표창", open: true }];


/* 연혁은 항상 최신순 — "Now" 가 맨 위 */
const tlYear = (e) => e.year === "Now" ? 9999 : Number(e.year) || 0;

/* V32 — 같은 기관의 여러 기록은 한 줄로 묶고, 눌러서 펼친다. 하위 기록의 id 로 들어오면 저절로 펼친다 */
function TlSub({ e }) {
  const ref = React.useRef(null);
  React.useEffect(() => {
    const go = () => {const h = decodeURIComponent((location.hash || "").slice(1));if (h && e.sub.some((x) => x[0] === h) && ref.current) {ref.current.open = true;const t = document.getElementById(h);if (t) t.scrollIntoView({ block: "center" });}};
    go();window.addEventListener("hashchange", go);return () => window.removeEventListener("hashchange", go);
  }, []);
  return (/*#__PURE__*/
    React.createElement("details", { className: "tl-sub", ref: ref }, /*#__PURE__*/
    React.createElement("summary", { className: "font-ko" }, /*#__PURE__*/React.createElement("span", null, `세부 기록 ${e.sub.length}건`), /*#__PURE__*/React.createElement("i", { "aria-hidden": "true" })), /*#__PURE__*/
    React.createElement("ol", null,
    e.sub.map(([id, t, d, x]) => /*#__PURE__*/
    React.createElement("li", { key: id, id: id }, /*#__PURE__*/React.createElement("b", { className: "font-ko" }, t), /*#__PURE__*/React.createElement("span", { className: "tl-sub__d font-sans" }, d), /*#__PURE__*/React.createElement("p", { className: "font-ko" }, x))
    )
    )
    ));

}

/* V33 — 기관 · 대기업 이력서 서식: 표 + 개조식(□ ○) + 소속 표기 사진 */
function OrgRecord({ org }) {
  return (/*#__PURE__*/
    React.createElement("div", { className: "org" }, /*#__PURE__*/
    React.createElement("p", { className: "org__bar" }, /*#__PURE__*/React.createElement("b", { className: "font-ko" }, "\uACBD\uB825 \uC0AC\uD56D")), /*#__PURE__*/
    React.createElement("div", { className: "org__body" }, /*#__PURE__*/
    React.createElement("table", { className: "org__t font-ko" }, /*#__PURE__*/React.createElement("tbody", null,
    org.rows.map(([k, v]) => /*#__PURE__*/
    React.createElement("tr", { key: k }, /*#__PURE__*/React.createElement("th", { scope: "row" }, k), /*#__PURE__*/React.createElement("td", null, Array.isArray(v) ? /*#__PURE__*/
    React.createElement("ul", { className: "org__duty" }, v.map(([lv, t]) => /*#__PURE__*/React.createElement("li", { key: t, className: lv ? "is-sub" : "" }, t))) :
    v))
    )
    )), /*#__PURE__*/
    React.createElement("div", { className: "org__figs" },
    org.figs.map(([src, full, cap, alt]) => /*#__PURE__*/
    React.createElement("figure", { key: src, className: "org__fig" }, /*#__PURE__*/
    React.createElement("a", { href: full, target: "_blank", rel: "noreferrer" }, /*#__PURE__*/React.createElement("img", { src: "images/" + src, alt: alt, loading: "lazy", decoding: "async" })), /*#__PURE__*/
    React.createElement("figcaption", { className: "font-ko" }, cap)
    )
    )
    )
    )
    ));

}

function TlRows({ rows }) {
  return (/*#__PURE__*/
    React.createElement("div", { className: "tl-list" }, /*#__PURE__*/
    React.createElement("span", { className: "tl-spine", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("i", null)),
    rows.map((e, i) => /*#__PURE__*/
    React.createElement("div", { key: e.id, id: e.id, className: "tl-row", "data-tlx": "row", "data-n": i + 1, style: { "--i": i } }, /*#__PURE__*/
    React.createElement("span", { className: "tl-year font-serif" }, e.year), /*#__PURE__*/
    React.createElement("div", { className: "tl-body" }, /*#__PURE__*/
    React.createElement("h3", { className: "font-ko" },
    e.title,
    e.tag && /*#__PURE__*/React.createElement("span", { className: "tl-tag font-sans" }, e.tag)
    ),
    e.desc && /*#__PURE__*/React.createElement("p", { className: "font-ko" }, e.desc),
    e.org && /*#__PURE__*/React.createElement(OrgRecord, { org: e.org }),
    e.sub && /*#__PURE__*/React.createElement(TlSub, { e: e }),
    e.proof && /*#__PURE__*/React.createElement("a", { href: e.proof, className: "tl-proof font-sans" }, e.proofLabel || "상장 원본 보기", " ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 13 }))
    )
    )
    )
    ));

}

/* 성장 경로 · 현장 일지 · 이력 목록을 내릴 때마다 다르게 — 움직임 줄이기 · JS 없음이면 아무것도 숨기지 않는다(프리렌더 그대로).
 * 등장(IntersectionObserver)은 한 번, 진행도(--tlp · --gp)와 ‘지금 읽는 줄’은 섹션 근처에서만 rAF 로 계산 */
function useTrajectoryMotion(ref) {
  React.useEffect(() => {
    const sec = ref.current;
    if (!sec || !window.matchMedia || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    sec.classList.add("tlx");
    const seen = new IntersectionObserver((es) => es.forEach((e) => {if (e.isIntersecting) {e.target.classList.add("is-in");seen.unobserve(e.target);}}), { rootMargin: "0px 0px -10% 0px", threshold: 0.08 });
    sec.querySelectorAll("[data-tlx]").forEach((n) => {if (!n.closest("details:not([open])")) seen.observe(n);});
    /* 접힌 그룹을 펼치면 그 안의 줄이 차례로 들어온다(접힌 내용은 관찰 대상이 아니므로 직접) */
    const onToggle = (e) => {
      if (!e.target.open || !sec.contains(e.target)) return;
      e.target.querySelectorAll("[data-tlx]:not(.is-in)").forEach((n, i) => setTimeout(() => n.classList.add("is-in"), 60 + i * 110));
      onScroll();
    };
    sec.addEventListener("toggle", onToggle, true);
    let raf = 0,near = false;
    const frame = () => {
      raf = 0;
      const vh = window.innerHeight,mid = vh * 0.46;
      const grow = sec.querySelector(".grow");
      if (grow) {const r = grow.getBoundingClientRect();grow.style.setProperty("--gp", Math.min(1, Math.max(0, (vh * 0.92 - r.top) / (vh * 0.6))).toFixed(3));}
      sec.querySelectorAll(".tl-group").forEach((g) => {
        const list = g.querySelector(".tl-list");
        if (!list || !list.offsetParent) return;
        const r = list.getBoundingClientRect();
        if (r.bottom < -40 || r.top > vh + 40) return;
        g.style.setProperty("--tlp", Math.min(1, Math.max(0, (mid - r.top) / Math.max(1, r.height))).toFixed(3));
        let best = null,bd = 1e9;
        list.querySelectorAll(".tl-row").forEach((row) => {const rr = row.getBoundingClientRect();const d = Math.abs(rr.top + rr.height / 2 - mid);if (d < bd) {bd = d;best = row;}});
        list.querySelectorAll(".tl-row.is-on").forEach((row) => {if (row !== best) row.classList.remove("is-on");});
        if (best && !best.classList.contains("is-on")) {
          best.classList.add("is-on");
          const dial = g.querySelector(".tl-dial b");
          if (dial) {dial.textContent = String(best.getAttribute("data-n")).padStart(2, "0");dial.classList.remove("flip");void dial.offsetWidth;dial.classList.add("flip");}
        }
      });
    };
    const onScroll = () => {if (near && !raf) raf = requestAnimationFrame(frame);};
    const io = new IntersectionObserver((es) => {near = es.some((e) => e.isIntersecting);if (near) onScroll();}, { rootMargin: "200px 0px" });
    io.observe(sec);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {seen.disconnect();io.disconnect();sec.removeEventListener("toggle", onToggle, true);window.removeEventListener("scroll", onScroll);window.removeEventListener("resize", onScroll);cancelAnimationFrame(raf);sec.classList.remove("tlx");};
  }, []);
}

function Trajectory() {
  const ref = useReveal();
  useTrajectoryMotion(ref);
  return (/*#__PURE__*/
    React.createElement("section", { id: "trajectory", ref: ref, style: { position: "relative", padding: "clamp(80px,12vw,150px) 0" } }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement(SectionHead, { no: "06 \uC131\uC7A5 \uACBD\uB85C", ko: "\uC5B4\uB514\uB85C \uC131\uC7A5\uD558\uACE0 \uC788\uB294\uAC00", en: "Development Trajectory",
      lead: "\uC5F0\uB300\uC21C \uBAA9\uB85D\uBCF4\uB2E4 \uBA3C\uC800, \uB2E4\uB8E8\uB294 \uBB38\uC81C\uAC00 \uC5B4\uB5BB\uAC8C \uCEE4\uC838 \uC654\uB294\uC9C0 \uBD05\uB2C8\uB2E4. \uC2DC\uAE30\uB294 \uC11C\uB85C \uACB9\uCE69\uB2C8\uB2E4 \u2014 \uC544\uB798 \uB2E8\uACC4\uB294 \uC21C\uC11C\uAC00 \uC544\uB2C8\uB77C \uBB38\uC81C\uC758 \uBCF5\uC7A1\uB3C4\uC785\uB2C8\uB2E4." }), /*#__PURE__*/
    React.createElement(GrowthPath, null), /*#__PURE__*/

    React.createElement("figure", { className: "tl-feature reveal", "data-cine": "pass", "data-tlx": "diary" }, /*#__PURE__*/
    React.createElement("a", { className: "tl-feature__main", href: "gallery.html#youth-day" }, /*#__PURE__*/
    React.createElement(Pic, { name: "youth-day-yonhap", fallback: "images/youth-day-yonhap.jpg",
      sizes: "(max-width: 900px) 92vw, 52vw", alt: "\uAE40\uC720\uBE48 \uD65C\uB3D9 \uAE30\uB85D \u2014 2026 \uCCAD\uB144\uC758\uB0A0 \uAE30\uB150\uD589\uC0AC \uD604\uC7A5 (\uC5F0\uD569\uB274\uC2A4 \uBCF4\uB3C4\uC0AC\uC9C4)", loading: "lazy", width: "860", height: "592" })
    ), /*#__PURE__*/
    React.createElement("figcaption", { className: "tl-feature__body" }, /*#__PURE__*/
    React.createElement("p", { className: "eyebrow font-ko" }, "\uC8FC\uC694 \uC7A5\uBA74 \u2014 2026"), /*#__PURE__*/
    React.createElement("h3", { className: "font-ko" }, "\uCCAD\uC640\uB300 \xB7 \uB300\uD1B5\uB839 \uC8FC\uAD00 2026 \uCCAD\uB144\uC758\uB0A0 \uAE30\uB150\uD589\uC0AC \uCC38\uC11D"), /*#__PURE__*/
    React.createElement("p", { className: "font-ko" }, "\uCCAD\uB144 \uB300\uD45C\uB85C \uCD08\uCCAD\uB418\uC5B4 \u20182026 \uCCAD\uB144\uC758 \uB0A0 \uC624\uD508\uB9C8\uC774\uD06C\u2019 \uD604\uC7A5\uC5D0 \uCC38\uC11D\uD588\uC2B5\uB2C8\uB2E4. \uCCAD\uB144 \uC815\uCC45\uC758 \uBC29\uD5A5\uACFC \uD604\uC7A5\uC758 \uACFC\uC81C\uB97C \uAD6D\uC815 \uCD5C\uACE0 \uC758\uC0AC\uACB0\uC815 \uB2E8\uC704\uC5D0\uC11C \uC9C1\uC811 \uB4E3\uACE0 \uAD50\uB958\uD55C \uAE30\uB85D\uC785\uB2C8\uB2E4."


    ), /*#__PURE__*/
    React.createElement("div", { className: "tl-feature__thumbs" }, /*#__PURE__*/
    React.createElement("a", { href: "gallery.html#g-youth-day-dialogue" }, /*#__PURE__*/React.createElement(Pic, { name: "youth-day-dialogue", fallback: "images/youth-day-dialogue-600.jpg", sizes: "(max-width: 900px) 30vw, 16vw", alt: "\uAE40\uC720\uBE48 \uD65C\uB3D9 \uAE30\uB85D \u2014 2026 \uCCAD\uB144\uC758\uB0A0 \uAE30\uB150\uD589\uC0AC, \uCCAD\uB144\uB4E4 \uC0AC\uC774\uC5D0\uC11C \uB9C8\uC774\uD06C\uB97C \uC7A1\uACE0 \uC774\uC57C\uAE30\uD558\uB294 \uB300\uD1B5\uB839", loading: "lazy", width: "600", height: "800", style: { objectPosition: "50% 42%" } })), /*#__PURE__*/
    React.createElement("a", { href: "gallery.html#g-youth-day-venue" }, /*#__PURE__*/React.createElement(Pic, { name: "youth-day-venue", fallback: "images/youth-day-venue-600.jpg", sizes: "(max-width: 900px) 30vw, 16vw", alt: "\uAE40\uC720\uBE48 \uD65C\uB3D9 \uAE30\uB85D \u2014 2026 \uCCAD\uB144\uC758\uB0A0 \uAE30\uB150\uD589\uC0AC, \uCCAD\uC640\uB300 \uD589\uC0AC\uC7A5 \uC804\uACBD", loading: "lazy", width: "600", height: "450" })), /*#__PURE__*/
    React.createElement("a", { href: "gallery.html#g-youth-day-mbc-02" }, /*#__PURE__*/React.createElement(Pic, { name: "youth-day-mbc-02", fallback: "images/youth-day-mbc-02-600.jpg", sizes: "(max-width: 900px) 30vw, 16vw", alt: "\uAE40\uC720\uBE48 \uD65C\uB3D9 \uAE30\uB85D \u2014 2026 \uCCAD\uB144\uC758 \uB0A0 \uC624\uD508\uB9C8\uC774\uD06C \uC0DD\uC911\uACC4 \uD654\uBA74", loading: "lazy", width: "600", height: "338" }))
    ), /*#__PURE__*/
    React.createElement("p", { className: "tl-feature__credit font-sans" }, "\uC0AC\uC9C4 \u24D2\uC5F0\uD569\uB274\uC2A4 \xB7 \uBC29\uC1A1 \uD654\uBA74 \u24D2\uC804\uC8FCMBC \xB7 \uD604\uC7A5 \uC0AC\uC9C4 \uC9C1\uC811 \uCD2C\uC601"), /*#__PURE__*/
    React.createElement("a", { href: "gallery.html#youth-day", className: "btn btn--ghost" }, "\uD604\uC7A5 \uC0AC\uC9C4 \uC804\uCCB4 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 14 }))
    )
    ), /*#__PURE__*/
    React.createElement(FieldDiary, null), /*#__PURE__*/
    React.createElement("ol", { className: "tl-ribbon font-ko", "aria-label": "\uC774\uB825 \uD55C\uB208\uC5D0" },
    TRAJ_GROUPS.map((g) => {
      const n = g.order ? g.order.length : TRAJECTORY.filter((e) => e.group === g.key).length;
      return /*#__PURE__*/React.createElement("li", { key: g.key, "data-tlx": "chip" }, /*#__PURE__*/React.createElement("a", { href: "#tlg-" + g.key }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, n), /*#__PURE__*/React.createElement("span", null, g.ko)));
    })
    ), /*#__PURE__*/
    React.createElement("div", { className: "tl-groups" },
    TRAJ_GROUPS.map((g) => {
      const rows = (g.order ?
      g.order.map((id) => TRAJECTORY.find((e) => e.id === id)) :
      TRAJECTORY.filter((e) => e.group === g.key)).
      slice().sort((x, y) => tlYear(y) - tlYear(x));
      return (/*#__PURE__*/
        React.createElement("div", { key: g.key, id: "tlg-" + g.key, className: "tl-group reveal", "data-kind": g.key }, /*#__PURE__*/
        React.createElement("div", { className: "tl-group__label" }, /*#__PURE__*/
        React.createElement("h3", { className: "font-ko" }, g.ko), /*#__PURE__*/
        React.createElement("p", { className: "tl-dial", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, "01"), /*#__PURE__*/React.createElement("i", { className: "font-sans" }, "/ ", String(rows.length).padStart(2, "0"))), /*#__PURE__*/
        React.createElement("span", { className: "tl-meter", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("i", null))
        ),
        g.open ? /*#__PURE__*/React.createElement(TlRows, { rows: rows }) : /*#__PURE__*/
        React.createElement("details", { className: "fold tl-fold" }, /*#__PURE__*/
        React.createElement("summary", null, /*#__PURE__*/
        React.createElement("span", { className: "fold__t" }, /*#__PURE__*/
        React.createElement("strong", { className: "font-ko" }, rows.length, "\uAC74 \uD3BC\uCCD0 \uBCF4\uAE30"), /*#__PURE__*/
        React.createElement("span", { className: "fold__line font-ko" }, rows.slice(0, 3).map((e) => e.title.split(" ")[0]).join(" · "), " \uC678")
        ), /*#__PURE__*/
        React.createElement("i", { className: "fold__icon", "aria-hidden": "true" })
        ), /*#__PURE__*/
        React.createElement(TlRows, { rows: rows })
        )

        ));

    })
    )
    )
    ));

}

/* ============================================================ ARTIFACTS */
const EDITIONS = [
{ n: "09", color: "var(--sky)", Icon: Home, title: "청약·공공임대 맞춤 추천 서비스\n집캐치(ZipCatch)",
  desc: "청약홈 분양공고와 LH 임대공고를 공공데이터 API로 수집해, 지역·주거비·가구 조건을 3단계로 입력하면 지금 지원할 수 있는 후보를 정리해 주는 소비자 서비스. 관심공고 저장·마감 알림과 운영용 CRM(매칭·고객·물건 관리)까지 설계·구현.",
  status: "Vercel 배포 완료", cta: "서비스 바로가기", url: "https://zipcatch.vercel.app", tags: ["청약홈 · LH API", "맞춤 추천", "Supabase · CRM"],
  group: "everyday-tools", origin: "independent", usage: "personal", point: "자격·예산·선호 적합도·마감 긴급도를 한 점수로 섞지 않도록 분리 설계 — 미확인 자격은 불충족으로 단정하지 않고, 당첨 확률은 산출하지 않는다." },
{ n: "10", color: "var(--apple)", Icon: MapPin, title: "감정평가사 필드워크\n3D 실지조사 시뮬레이터",
  desc: "광화문에서 잠실까지 서울을 직접 걸으며 의뢰를 수행하는 3D 학습 게임. 의뢰 수임 → 현장조사 → 지적측량 → 토지이동 → 등기촉탁의 5단계를 그대로 따라가고, 조문 카드 24장과 지목 도감 28종을 장소에서 수집한다. 감정평가에 관한 규칙·공간정보관리법·건축법·민법 조문을 현장 상황에 붙여 기억하도록 설계.",
  status: "Vercel 배포 완료", cta: "필드워크 체험", url: "https://appraiser-fieldwork.vercel.app/", tags: ["Three.js · WebGL", "실지조사 5단계", "조문 24 · 지목 28"],
  point: "법조문을 글이 아니라 장소로 기억하게 만드는 것이 설계의 목표 — 서울의 실제 시간과 햇빛 아래에서 조사 절차를 몸으로 익힌다." },
{ n: "17", color: "var(--apple)", Icon: Cpu, title: "AX 컨설팅 스튜디오 · 에이전트 관제\nAtelier AX",
  desc: "개인사업자로 운영하는 독립 AX 컨설팅 스튜디오 아뜰리에 AX의 자사 시연 제품. AI 직원에게 업무를 배정하고, 실행 과정을 실시간으로 관찰하고, 산출물을 검증·승인하는 관제 대시보드. 라이브·업무·승인·인력·성과 5개 화면에서 도구 호출(웹 검색·파일 수정·코드 실행)과 하위 에이전트 위임·업무 인계, 정책 차단, 결재 대기를 사람이 일하는 사무실처럼 보여 준다. 서버 없이 브라우저 안에서만 도는 공개 시연 모드를 함께 제공. 2.0에서는 아이디어를 설명하면 AI 팀(기획·디자인·개발·검수)이 6단계로 일하는 과정을 쉬운 말로 보여 주고 범위·설계·검토·공개 4곳에서 사용자 승인을 받는 ‘프로젝트 스튜디오’를 더했다.",
  status: "Vercel 배포 완료", cta: "관제 화면 보기", url: "https://atelier-ax.vercel.app/performance/", tags: ["AI Agent 관제", "프로젝트 스튜디오", "승인 워크플로"],
  group: "everyday-tools", origin: "independent", usage: "personal", point: "에이전트가 한 일을 사람이 검증·승인해야 끝나는 구조 — 시연 모드의 가상 활동은 실제 성과 지표에 합산하지 않는다." },
{ n: "12", color: "var(--sky)", Icon: LayoutGrid, title: "국민용 국정 브리핑\n국정 상황판",
  desc: "대통령 동정·대통령실·정부 정책·국무회의와 국회, 증시·환율·부동산·산업까지 국정과 경제를 한 화면에 모은 상황판. 공개 뉴스 RSS와 시세를 서버리스 함수가 모아 섹션별로 배정하고, 중복 기사를 걸러 언론사 원문 사진과 함께 보여준다. 섹션 필터·검색, 지수 추이 스파크라인, 라이트·다크 모드 지원.",
  status: "Vercel 배포 완료", cta: "상황판 보기", url: "https://gukjeong-hannune.vercel.app/", tags: ["공개 RSS · 시세 수집", "Vercel Serverless", "외부 라이브러리 0"],
  group: "everyday-tools", origin: "independent", usage: "personal", point: "수집이 실패해도 화면이 비지 않게 — CDN 20분 캐시와 stale-while-revalidate로 즉시 응답하고, 실패하면 저장된 스냅샷으로 대체. 포털은 기사를 옮겨 실을 뿐 매체가 아니므로 출처·언론사 수에서 뺐다." },
{ n: "11", color: "var(--pink)", Icon: Quote, title: "성경 말씀 × 인문학 서재\nSalvation",
  desc: "\"지금, 어떤 마음이신가요?\"에서 시작해 마음 상태·주제별로 성경 말씀과 인문학·철학의 문장을 이어 주는 서재형 PWA. 오늘의 말씀, 말씀·인문학 서재, 묵상 노트·기도 제목·말씀 암송·통독 진도를 쌓는 '나의 성소', 마스코트 등불이(시편 119:105)가 안내하는 상담 챗봇까지 설계·구현.",
  status: "Vercel 배포 완료", cta: "서재 둘러보기", url: "https://malsseum-guwon.vercel.app/", tags: ["PWA · 오프라인", "Supabase 동기화", "위기 신호 안전장치"],
  point: "챗봇이 위기 신호를 감지하면 해석·성찰 대화를 즉시 멈추고 109·1577-0199 등 24시간 상담 기관을 먼저 안내 — 입력 문장은 저장하지 않고 감지 사실만 남긴다." },
{ n: "16", color: "var(--lilac)", Icon: Scale, title: "법조 시장 상황판\n법조시장 한눈에",
  desc: "정비사업·사건 수요·변호사 공급·입법·규제·로펌 경쟁을 한 화면에 모아 로펌 전략팀이 바로 전략 판단으로 옮기도록 만든 법조 시장 상황판. 열린국회정보 발의 법률안, 국가법령정보센터 시행 예정 법령·판례, 대한변협 지방회별 회원현황을 하루 단위로 갱신하고, 민법 기간 계산 조문에 맞춘 기한 계산기를 함께 제공.",
  status: "Vercel 배포 완료", cta: "상황판 보기", url: "https://legal-pulse-pearl.vercel.app", tags: ["국회 · 법제처 · 대한변협", "Next.js · 일 단위 갱신", "기한 계산기"],
  group: "everyday-tools", origin: "independent", usage: "personal", point: "출처 없는 예시 수치는 넣지 않는다 — 인증키가 없거나 수집에 실패한 값은 '인증키 필요'·'불러오지 못함'과 이유를 그대로 보여 주고, 지방회 합계가 맞지 않으면 화면에 올리지 않는다." },
{ n: "13", color: "var(--butter)", Icon: LayoutGrid, title: "식재료·생활용품 살림 기록 서비스\n곳간(Gotgan)",
  desc: "주문 화면이나 영수증을 찍으면 식재료 보관 기한과 생활용품 재구매 시점을 셈해 알려 주는 자취생·주부용 살림 기록 서비스. 구역별 곳간, 자동 장보기, 월별 가계, 달력 알림까지 설계·구현.",
  status: "Vercel 배포 완료", cta: "서비스 바로가기", url: "https://gotgan-three.vercel.app", tags: ["사진 판독 · Claude API", "PWA · 오프라인", "서버리스 보안 설계"],
  point: "구매자용 주문 API가 없어 사진을 입력으로 택하고, 판독은 Claude API → 브라우저 OCR → 붙여넣기로 폴백 — 살림 기록은 서버에 남기지 않는다." },
{ n: "14", color: "var(--pink)", Icon: Sparkle, title: "K-뷰티 성분 처방 서비스\n성분관(Seongbun)",
  desc: "6문항 피부 진단으로 성분 18종을 점수화해 서울·도쿄·뉴욕의 루틴 철학별로 3–5종을 처방하는 웹 서비스. 루틴 체크, 2주 간격 도입 플랜, 레이어링 궁합표, 성분 사전을 KO / EN으로 제공.",
  status: "Vercel 배포 완료", cta: "진단 시작하기", url: "https://seongbun.vercel.app", tags: ["피부 진단 · 성분 18종", "KO / EN", "프레임워크 0"],
  point: "자극 조합과 한꺼번에 시작하는 습관이 문제 — 하나씩 들이는 일정과 궁합표로 원인을 추적하게 했다." },
{ n: "15", color: "var(--lilac)", Icon: Newspaper, title: "YouTube 커뮤니티 기능 제안서\nProject Plaza",
  desc: "Google Korea(YouTube)를 독자로 쓴 PRD 형식의 외부 기능 제안서. 댓글을 관계의 입구로 바꾸는 4개 기능, 한국 우선 파일럿, Premium·Lite 패키징, HEART 지표와 실험 설계를 담았다.",
  status: "Vercel 배포 완료", cta: "제안서 읽기", url: "https://yubin-project-plaza.vercel.app", tags: ["PRD · CUJ · HEART", "실험 설계", "1분 요약 모드"],
  point: "DM이 앱 밖 초대 링크로만 시작된다는 점에서 출발 — 기능보다 ‘대화를 시작할 이유’를 제안했다." },
{ n: "01", color: "var(--butter)", Icon: Newspaper, title: "6·3 지방선거\nAI 카드뉴스 & 시네마틱 영상",
  desc: "GPT Image-2, Suno AI, ElevenLabs를 결합하여 2026 전국동시지방선거 결과를 분석·시각화한 인스타그램 카드뉴스 6종과 내레이션 영상. 사회학적 분석을 2030 세대의 소비 포맷으로 옮긴 생성형 AI 미디어 작업.",
  status: "Google Drive 스트리밍 자산 구축 완료", cta: "영상 바로 보기", url: "https://drive.google.com/file/d/1k4BcuFz671SajLydfRs5gMRFG2Hu3RWj/view?usp=sharing", video: "video/edition-04.mp4", tags: ["GPT Image-2", "Suno AI", "ElevenLabs"] },
{ n: "02", color: "var(--lilac)", Icon: Sparkle, title: "Veo 3 × Google Vids\n르엘 성수 브랜드 필름",
  desc: "Google Vids의 Veo 3 모델을 활용하여 주거 브랜드 '르엘 성수'의 공간 가치를 영상 언어로 구성한 브랜드 필름. 텍스트 프롬프트만으로 영상을 생성·편집하여 부동산 영상 제작 과정을 간소화.",
  status: "Google Drive 스트리밍 자산 구축 완료", cta: "홍보 영상 보기", url: "https://drive.google.com/file/d/1NQRlbAKrxlap8Nfdec3hAdx0pN3ewDhN/view?usp=sharing", video: "video/edition-05.mp4", tags: ["Veo 3", "Google Vids", "Brand Film"] },
{ n: "03", color: "var(--sky)", Icon: Award, title: "Louis Vuitton & 시네마틱 캠페인 필름",
  desc: "메종 루이비통의 헤리티지와 장인정신을 절제된 무드의 시네마틱 광고로 재해석한 브랜드 캠페인 필름. 텍스트 프롬프트 기반의 생성형 AI만으로 럭셔리 광고 특유의 질감과 격조를 구현.",
  status: "Google Drive 스트리밍 자산 구축 완료", cta: "캠페인 영상 보기", url: "https://drive.google.com/file/d/1mIEmvwjPfZwuXYZRkWW9FzZU3uvCUq69/view?usp=sharing", video: "video/edition-06.mp4", tags: ["Veo 3", "Google Vids", "Luxury Film"] },
{ n: "04", color: "var(--pink)", Icon: PlayCircle, title: "Hyperframe × ElevenLabs\n멀티미디어 프로모션",
  desc: "복수의 생성형 AI 도구를 활용하여 부동산 청약 데이터와 플랫폼 사용성을 대중이 이해하기 쉽도록 구성한 영상·오디오 브랜딩 프로젝트.",
  status: "Google Drive 스트리밍 자산 구축 완료", cta: "프로모션 영상 보기", url: "https://drive.google.com/file/d/1F3PssuwdFkcWaiT6fZHgQlz44As0I2nq/view?usp=sharing", video: "video/edition-03.mp4", tags: ["Generative AI", "Video", "Audio Branding"] },
{ n: "05", color: "var(--sky)", Icon: BarChart, title: "공공데이터 API 활용\n청약 인사이트 대시보드",
  desc: "청약홈 OpenAPI로 분양정보·지역별 경쟁률·당첨자 가점 통계를 모으고, AI 당첨 확률 계산기와 청약 핫플레이스 지도를 더한 시장 대시보드.",
  status: "Vercel 배포 · 데모 종료", cta: "공개 데모 종료", url: "", tags: ["청약홈 OpenAPI", "Dashboard", "Data Viz"],
  point: "시장 판단에 필요한 지표만 골라 나란히 배치 — 무엇을 병렬할지가 곧 분석의 설계." },
{ n: "06", color: "var(--apple)", Icon: Cpu, title: "업무 메일 우선순위 분류\n— 급한 것부터 보이게",
  desc: "들어오는 업무 메일을 우선순위로 1차 분류하는 방향의 실무 도구. 화면 · 기준 · 결과는 비공개입니다.",
  status: "법무법인 실무 · 비공개", cta: "세부 비공개", url: "", tags: ["업무도구 연동", "1차 분류"],
  work: [["방향", "메일함 직접 확인 → 우선순위 1차 분류로"], ["내 역할", "분류 기준 설계 · 구현"], ["공개 범위", "세부 비공개"]],
  group: "enterprise-systems", origin: "organizational", usage: "professional", point: "기준은 사람이 정하고, 1차 분류만 컴퓨터에 맡기는 방향." },
{ n: "07", color: "var(--apple)", Icon: Mail, title: "반복 발송 업무 자동화\n— 사내 운영 적용",
  desc: "사내 메일 연동으로 반복되던 문서 발송 절차를 자동화 · 표준화한 업무 프로그램. 세부 구조와 결과는 비공개입니다.",
  status: "사내 운영 적용 · 비공개", cta: "세부 비공개", url: "", tags: ["메일 연동", "업무 자동화"],
  work: [["방향", "수작업 반복 발송 → 표준화 · 자동 발송으로"], ["내 역할", "연동 · 자동화 구현"], ["공개 범위", "세부 비공개"]],
  group: "enterprise-systems", origin: "organizational", usage: "professional", point: "반복 절차를 표준화해 사람은 예외만 보도록." }];


/* 어디에 보이는가 — 번호(n)가 곧 영구 id(#ed-NN)다. 화면 순서가 바뀌어도 링크는 그대로 이어진다.
 *   everyday-tools     The Artifacts — 직접 기획 · 개발 · 배포하고 일상에서 쓰는 개인 제품 4가지(origin independent · usage personal)
 *   enterprise-systems 법률 AX 지휘실 — 실무(07 네이버웍스 급여명세서) · 운영 흐름(06 고객 메일 자동 분류)
 *   supplementary      Research Archive — 학습용 시뮬레이터 · 개인 실험 · 제안서 · 생성형 AI 콘텐츠
 * 작업의 성격(누가 만들어 어디서 쓰는가)과 배포 상태는 따로 본다 — Vercel 배포는 회사 도입의 증거가 아니다. */
const TOOL_ORDER = ["09", "16", "17", "12"];
const ARCHIVE_ORDER = ["10", "14", "11", "15", "13", "05", "01", "02", "03", "04"];
const edOf = (n) => {const e = EDITIONS.find((x) => x.n === n);return { ...e, group: e.group || "supplementary" };};
const pad2 = (i) => String(i).padStart(2, "0");
const TOOLS = TOOL_ORDER.map((n, i) => ({ ...edOf(n), no: pad2(i + 1) }));
const ARCHIVE = ARCHIVE_ORDER.map((n, i) => ({ ...edOf(n), no: pad2(i + 1) }));
/* 네 가지 도구 — 왜 만들었는지 · 어떻게 쓰는지(작업 카드의 사실에서만) · 실제 화면 · 그 제품만의 공간 */
const TOOL_META = {
  "09": { name: "ZipCatch · 집캐치", shot: "zc-home", env: "The Housing Landscape", envKo: "지도 위 필지에서 아파트 단지가 솟고, 위치 표시가 꽂힙니다",
    why: "청약홈 분양공고와 LH 임대공고가 따로 흩어져 있어, 내 조건에 맞는 공고를 한곳에서 찾기 어려웠습니다.", use: "내 조건으로 지금 지원할 수 있는 공고와 가까운 마감을 확인할 때 씁니다.",
    made: "두 공고를 공공데이터 API로 모아, 지역 · 주거비 · 가구 조건 3단계 입력으로 지금 지원할 수 있는 후보를 정리하는 서비스.",
    link: "흩어진 주거 정보를 사용자의 판단 기준으로 다시 묶기 — 부동산 영역의 의사결정 지원",
    line: "흩어진 청약 · 임대 공고 → 조건 3단계로 지원 가능 후보 정리", extra: "한국경제 · 중앙일보 소개",
    press: [["한국경제 보도", "https://www.hankyung.com/article/202611110211i"], ["중앙일보 보도", "https://www.joongang.co.kr/article/25477695"], ["11.11 시연 현장", "gallery.html#rei-day"]] },
  "16": { name: "법조시장 한눈에", shot: "lp-home", env: "The Regulatory Landscape", envKo: "개발 대상지 위로 법률안 · 법령 · 판례가 층으로 내려앉습니다",
    why: "발의 법률안 · 시행 예정 법령 · 판례 · 변호사 현황이 기관마다 흩어져 있어, 법조 시장의 흐름을 한 번에 보기 어려웠습니다.", use: "법률안 진행과 시행 예정 법령, 불변기간 만료일을 확인할 때 씁니다.",
    made: "국회 · 법제처 · 대한변협 공개 자료를 하루 단위로 갱신하는 상황판과, 민법 기간 계산 조문에 맞춘 기한 계산기.",
    link: "흩어진 법률 정보를 리서치 흐름으로 — 출처와 연결 상태를 함께 공개",
    line: "기관마다 흩어진 법조 정보 → 매일 갱신 상황판 · 기한 계산기", extra: "국회 · 법제처 · 대한변협 공개 자료" },
  "17": { name: "Atelier AX", shot: "ax-live", env: "The Agent Workspace", envKo: "사무실 평면 위 네 역할 사이로 업무가 흐르고, 승인 책상에서 끝납니다",
    why: "AI 에이전트가 무엇을 하는지 보이지 않으면 결과를 믿고 맡기기 어려웠습니다.", use: "AI 팀에 일을 맡기고 진행 단계와 승인 대기를 확인할 때 씁니다.",
    made: "AI 직원에게 업무를 배정하고, 실행 과정을 관찰하고, 산출물을 사람이 검증 · 승인하는 관제 대시보드.",
    link: "배정 · 실행 가시성 · 사람의 승인 — AX 를 운영하는 원칙 그 자체",
    line: "보이지 않는 AI 작업 → 배정 · 실행 관찰 · 사람 승인 대시보드", extra: "사람 승인 단계" },
  "12": { name: "국정 상황판", shot: "gk-home", env: "The National Information Landscape", envKo: "정책 · 국회 · 경제 · 시장 네 갈래가 한 판으로 모입니다",
    why: "국정 소식과 경제 지표를 여러 포털과 앱을 오가며 봐야 했습니다.", use: "국정 · 정책 · 증시 · 환율의 흐름을 한 번에 훑을 때 씁니다.",
    made: "공개 뉴스 RSS와 시세를 서버리스 함수로 모아 섹션별로 배정하고 중복 기사를 거른 국정 · 경제 상황판.",
    link: "정책과 시장 정보를 한 장의 개관으로 — 공공 영역의 흐름 읽기",
    line: "여러 포털의 국정 · 경제 소식 → 중복 거른 한 장 상황판", extra: "RSS · 시세 서버리스 수집" }
};

/* ============================================================ 법률 AX — 법률 AX 6대 시스템 (V6.1)
 * GROUP A(01–03) 법무법인 실무 기반 · 사내 구축(화면 비공개) — 정비사업 실무라서 건축 · 공간정보 · 문서로 보여 준다.
 * GROUP B(04–06) 개인 구현 공개 시연 — legal-ax.html 과 같은 가상 데이터(legal-ax-data.js)와 같은 규칙(legal-ax-domain.js)을 그대로 쓴다.
 * 두 그룹을 합쳐 '법무법인 도입 6종'이라 부르지 않는다. 소속 · 구축 주체 · 운영 상태를 항목마다 따로 적는다.
 * 건축 모형(city.js)은 01 · 03 과 실무(보상자료)에서만 그리고, 04–06 을 고르면 캔버스 장면을 내린다. */
const AX_SYSTEMS = [
{ id: "ax-reintel", number: "01", group: "A", koreanTitle: "법령·규제 변화 관제 시스템", englishName: "RE:INTELLIGENCE · Regulatory Monitoring",
  line: "흩어진 법령 · 고시 변화 → 사업지 · 단계별 변호사 검토 큐", badges: ["사내 구축", "상급자 검수 · 공식 도입"],
  category: "firm-practice", ownership: "law-firm-work", implementationStatus: "internal-built",
  problem: "정비사업은 사업 단계 · 토지이용규제 · 조례 · 고시 · 행정절차의 변화에 영향을 받습니다. 서로 다른 출처를 손으로 확인하면 검토 누락이 생길 수 있습니다.",
  solution: "사업지를 기준으로 법령 · 고시 · 조례 · 행정 공고의 변화를 모으고, 그 사업의 어느 단계와 부지의 어느 요소에 관련되는지 정리해 변호사 검토로 올리는 구조를 설계했습니다.",
  built: "법무법인 사내에서 구축했고, 상급자 검수를 거쳐 사무소에 공식 도입했고, 전 구성원이 사용합니다. 실제 화면과 자료는 공개하지 않으며, 이 화면의 사업지 · 변경은 가상입니다.",
  human: "감지된 변경이 그 사업에 어떤 법적 효력을 갖는지는 변호사가 판단합니다. 시스템은 검토 대상을 드러낼 뿐입니다.",
  interaction: "사업지 A/B/C 를 고르면 필지 · 건물 배치 · 사업 단계가 함께 바뀌고, 규제 레이어를 고르면 그 레이어가 부지의 어느 부분에 걸리는지 보입니다.",
  demoPath: null, evidence: "career.html#practice-strategy" },
{ id: "ax-assembly", number: "02", group: "A", koreanTitle: "정비사업 총회결의 위험 검토 시스템", englishName: "Assembly Risk Engine",
  line: "명부 · 위임장 수작업 대조 → 의결권 · 정족수 시뮬레이션", badges: ["사내 구축", "상급자 검수 · 공식 도입"],
  category: "firm-practice", ownership: "law-firm-work", implementationStatus: "internal-built",
  problem: "조합원 명부 · 의결권 · 위임장 · 소집 통지 · 정족수 · 안건별 결과 사이의 불일치를 사람이 반복해서 대조해야 합니다.",
  solution: "서류를 서로 맞대는 대조 규칙을 정하고, 맞지 않는 곳을 '확인 필요' 예외 목록으로 모으는 구조를 설계했습니다.",
  built: "법무법인 사내에서 구축했고, 상급자 검수를 거쳐 사무소에 공식 도입했고, 전 구성원이 사용합니다. 실제 명부 · 서류는 공개하지 않으며, 이 화면의 총회 · 조합원 · 수치는 가상입니다.",
  human: "총회결의의 효력이나 무효 여부는 시스템이 정하지 않습니다. 예외 목록을 보고 변호사가 판단합니다.",
  interaction: "안건을 고르면 의결권 · 정족수 대조가 바뀌고, 검토 규칙을 누르면 그 규칙이 보는 가상 서류와 해당 조합원 자리가 표시됩니다.",
  demoPath: null, evidence: "career.html#practice-strategy" },
{ id: "ax-contract", number: "03", group: "A", koreanTitle: "공사도급계약 변경 위험 분석 시스템", englishName: "Contract Risk Intelligence",
  line: "조항 변경 누락 위험 → 조항 단위 비교 · 공사비 증감 · 승인", badges: ["사내 구축", "상급자 검수 · 공식 도입"],
  category: "firm-practice", ownership: "law-firm-work", implementationStatus: "internal-built",
  problem: "계약 변경에 따라 공사 범위 · 공사비 · 지급조건 · 책임 부담이 달라질 수 있고, 두 계약서를 눈으로 비교하면 바뀐 조항을 놓치기 쉽습니다.",
  solution: "변경 전 · 후 계약서를 조항 단위로 맞대고, 바뀐 조항을 대금 · 책임 · 손해배상 같은 검토 분류에 걸어 표시하는 구조를 설계했습니다.",
  built: "법무법인 사내에서 구축했고, 상급자 검수를 거쳐 사무소에 공식 도입했고, 전 구성원이 사용합니다. 실제 계약서는 공개하지 않으며, 이 화면의 건축물 · 계약 조항은 가상입니다.",
  human: "공사비 증액의 크기나 법적 책임의 유불리는 시스템이 계산하지 않습니다. 바뀐 곳만 보여 주고, 판단은 변호사가 내립니다.",
  interaction: "변경 전 · 후 손잡이를 움직이면 건축물의 층수가 바뀌고, 그 변경과 연결된 계약 조항과 검토 항목이 차례로 강조됩니다.",
  demoPath: "legal-ax.html#task=contract&field=realestate", evidence: "career.html#practice-strategy" },
{ id: "ax-evidence", number: "04", group: "B", koreanTitle: "송무기록·쟁점·증거 분석", englishName: "Litigation Evidence Intelligence",
  line: "흩어진 주장 · 증거 → 원문 문단까지 잇는 근거 지도", badges: ["가상 사건 7개 분야", "규칙 기반 · 모델 호출 없음"],
  category: "personal-demo", ownership: "independent", implementationStatus: "public-demo",
  problem: "사건기록에 흩어진 주장 · 사실 · 증거 · 시간의 흐름을 한 번에 파악하기 어렵습니다.",
  solution: "주장마다 근거 자료를 잇고, 근거가 원문의 어느 문단에 있는지 기록하며, 주장과 자료의 기재가 다르면 규칙으로 표시하는 구조를 만들었습니다.",
  built: "개인 구현 공개 시연입니다. 민사 · 형사 · 가사 등 일곱 분야의 가상 사건으로 실제 작동합니다(모델 호출 없음 · 규칙 기반 · 문서 검색).",
  human: "자료가 다르다는 표시는 '추가 검토 필요'일 뿐, 사실인정이나 진술의 진위 판단이 아닙니다.",
  interaction: "주장을 누르면 관련 증거가 강조되고, 증거를 누르면 그 문서의 원문 문단이 열립니다.",
  demoPath: "legal-ax.html#task=evidence&field=civil", evidence: "legal-ax.html#task=evidence&field=civil" },
{ id: "ax-research", number: "05", group: "B", koreanTitle: "법령·문서 근거 탐색", englishName: "Legal Research Desk",
  line: "유창한 답 대신 → 조문 원문 · 기준일을 확인하는 탐색", badges: ["색인 조문 · 사건 문서", "판례 원문 미연동"],
  category: "personal-demo", ownership: "independent", implementationStatus: "public-demo",
  problem: "법률정보의 정확성은 답변의 유창함이 아니라 근거와 기준일의 확인에서 출발합니다.",
  solution: "색인된 법령 조문과 사건 문서만 찾고, 요약과 원문을 나누어 보여 주며, 원문을 옮긴 시점과 출처 확인 상태를 함께 적었습니다.",
  built: "개인 구현 공개 시연입니다. 판례 원문은 연동하지 않았으므로 판례 검색 기능이라고 부르지 않습니다.",
  human: "조문의 현행 여부와 사안 적용은 국가법령정보센터 원문과 변호사의 검토로 확인합니다.",
  interaction: "검색어와 자료 종류에 따라 결과가 바뀌고, 결과를 고르면 원문 · 요약 · 기준일이 바뀝니다. 사건 문서는 해당 문단으로 이어집니다.",
  demoPath: "legal-ax.html#task=research&field=civil", evidence: "legal-ax.html#task=research&field=civil" },
{ id: "ax-matter", number: "06", group: "B", koreanTitle: "사건 접수·기한·검토 업무관리", englishName: "Matter Operations",
  line: "흩어진 진행 상태 → 단계 · 기한 · 검토를 한 화면에", badges: ["가상 감사기록", "외부 발송 없음"],
  category: "personal-demo", ownership: "independent", implementationStatus: "public-demo",
  problem: "상담부터 자료 수집 · 담당자 지정 · 기한 확인 · 검토 승인까지 진행 상태가 여러 경로에 흩어집니다.",
  solution: "사건 단계 · 담당자 · 필요 서류 · 기한 · 검토 상태를 한 화면에 두고, 바꾼 내용을 모두 가상 감사기록에 남기는 구조를 만들었습니다.",
  built: "개인 구현 공개 시연입니다. 외부 제출 · 발송 기능은 없고, 상태는 이 브라우저 탭에만 저장됩니다.",
  human: "법정기간은 자동으로 확정하지 않습니다. 송달일 · 기산점 · 공휴일 · 개별 절차를 변호사가 확인합니다.",
  interaction: "담당자 · 서류 보유 · 업무 단계 · 검토 상태를 바꾸면 화면과 감사기록에 바로 반영되고, 상세 시연과 같은 기록을 씁니다.",
  demoPath: "legal-ax.html#task=matter&field=civil", evidence: "legal-ax.html#task=matter&field=civil" }];

const AX_STATUS_KO = { "internal-built": "사내 구축 · 화면 비공개", "internal-applied": "사내 적용", "public-demo": "개인 구현 · 공개 시연", planned: "향후 고도화" };
const AX_GROUPS = [
{ k: "A", ko: "법무법인 실무 기반 전문 AX", sub: "정비사업 · 사내 구축 · 화면 비공개" },
{ k: "B", ko: "개인 구현 법률 AX 공개 시연", sub: "가상 사건 · 직접 작동 · 법무법인 도입 시스템 아님" }];

/* 시스템 01 — 가상 사업지 세 곳. 단계 · 변경 감지는 가상이며 실제 고시 · 조례가 아니다 */
const RE_STAGES = ["정비구역 지정", "조합 설립", "사업시행계획", "관리처분계획", "착공 · 분양", "준공 · 이전"];
const RE_SITES = [
{ k: "A", type: "재개발 · 노후 저층 주거지(가상)", stage: 2, flag: 2, change: "가상 조례 개정안 — 건축물 높이 기준 관련 문구 변경 감지", rel: "사업시행계획 — 건축계획(높이) 검토" },
{ k: "B", type: "재건축 · 중층 아파트 단지(가상)", stage: 2, flag: 1, change: "가상 도시관리계획 결정 고시 — 용도지역 경계 조정 관련 고시 감지", rel: "사업시행계획 — 용적률 · 건축 규모의 전제 검토" },
{ k: "C", type: "소규모 블록 정비(가상)", stage: 2, flag: 3, change: "가상 행정 공고 — 접도 도로 확폭 계획 공고 감지", rel: "사업시행계획 — 대지 경계 · 기반시설 부담 검토" }];

const RE_LAYERS = [
{ ko: "정비구역 경계", src: "정비계획 고시", where: "사업지 경계선 전체 — 금색 점선" },
{ ko: "용도지역 구분", src: "토지이용규제", where: "사업지를 나누는 두 구역 — 색으로 구분" },
{ ko: "높이 기준", src: "조례", where: "계획 매스 위의 기준면 — 남색 면" },
{ ko: "접도 도로 · 기반시설", src: "행정 공고", where: "사업지의 한 변과 확폭 예정 띠" }];

/* 시스템 02 — 가상 총회. 수치는 시연용이며, 정족수 기준은 '가상 정관'의 시연 규칙이다(실제 요건은 법령 · 정관 확인) */
const ASM = {
  members: 120, direct: 26, proxy: 21, written: 41,
  agendas: [
  { id: "a1", ko: "제1호 안건 — 예산안 승인", rule: "half", yes: 58, no: 22, abst: 8 },
  { id: "a2", ko: "제2호 안건 — 정비사업비 변경", rule: "twothirds", yes: 81, no: 5, abst: 2 },
  { id: "a3", ko: "제3호 안건 — 임원 선임", rule: "direct", yes: 51, no: 30, abst: 7 }],

  ruleKo: { half: "조합원 과반수 출석 · 출석 과반수 찬성", twothirds: "조합원 3분의 2 이상 찬성", direct: "과반수 출석 · 출석 과반수 찬성 · 조합원 20% 이상 직접 출석" },
  exc: [
  { id: "E1", ko: "위임장 2건 — 위임인 서명 대조 불일치", seats: [30, 41], dPresent: 2, dYes: 2, rule: "R3" },
  { id: "E2", ko: "명부 미등재 의결권 1건 — 권리 승계 신고 확인 필요", seats: [60], dPresent: 1, dYes: 1, rule: "R2" },
  { id: "E3", ko: "소집 통지 수령 확인 누락 3명", seats: [95, 101, 117], dPresent: 0, dYes: 0, rule: "R1" },
  { id: "E4", ko: "서면결의서 · 현장 출석 중복 1건", seats: [5], dPresent: 1, dYes: 1, rule: "R4" }],

  rules: [
  { id: "R1", ko: "소집 통지 대조", docs: ["소집 공고문", "등기우편 발송 목록", "수령 확인 목록"], who: "absent" },
  { id: "R2", ko: "조합원 명부 대조", docs: ["조합원 명부(기준일)", "권리 승계 신고서"], who: "written" },
  { id: "R3", ko: "위임장 검토", docs: ["위임장 21건", "서명 대조표"], who: "proxy" },
  { id: "R4", ko: "서면결의 · 출석 중복", docs: ["서면결의서 접수대장", "현장 출석부"], who: "direct" },
  { id: "R5", ko: "정족수 · 의결 대조", docs: ["출석 집계표", "안건별 투표 결과표"], who: "all" }]

};

/* 단계 자동 재생 — 화면에 처음 들어오면 한 번 끝까지, 이후로는 누른 단계로 (실무 카드) */
function useStepper(ctl, n, gap) {
  const [step, setStep] = React.useState(-1);
  const timer = React.useRef(0);
  const go = (i, ms) => {setStep(i);if (ctl.current) ctl.current.tween("k", i + 1, ms || 1100);};
  const play = () => {
    clearTimeout(timer.current);
    let i = 0;
    const tick = () => {go(i);i += 1;if (i < n) timer.current = setTimeout(tick, prefersCalm() ? 0 : gap || 1600);};
    tick();
  };
  const stop = () => clearTimeout(timer.current);
  React.useEffect(() => stop, []);
  return { step, go: (i) => {stop();go(i);}, play, stop, reset: () => {stop();setStep(-1);} };
}
function useOnce(ref, fn, thr) {
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver) {fn();return;}
    const io = new IntersectionObserver((es) => {if (es[0].isIntersecting) {io.disconnect();fn();}}, { threshold: thr || 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
}

/* ---------------------------------------------------------------- 지연 로드 — 건축 엔진 · 법률 AX 데이터는 법률 AX 섹션 가까이에서만 */
const AX_ASSETS = { city: "city.js?v=4", data: "legal-ax-data.js?v=1", domain: "legal-ax-domain.js?v=1" };
const axLoading = {};
function loadScript(src) {
  if (!axLoading[src]) axLoading[src] = new Promise((ok, no) => {
    const s = document.createElement("script");s.src = src;s.async = true;
    s.onload = ok;s.onerror = () => {delete axLoading[src];no(new Error(src));};
    document.head.appendChild(s);
  });
  return axLoading[src];
}
const AXReady = React.createContext({ city: false, lax: false });
function useNear(ref, margin) {
  const [near, setNear] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver) {setNear(true);return;}
    const io = new IntersectionObserver((es) => {if (es[0].isIntersecting) {setNear(true);io.disconnect();}}, { rootMargin: margin || "900px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return near;
}
function useScripts(on, list) {
  const [ok, setOk] = React.useState(false);
  React.useEffect(() => {
    if (!on || ok) return;
    let live = true;
    Promise.all(list.map(loadScript)).then(() => {if (live) setOk(true);}, () => {});
    return () => {live = false;};
  }, [on]);
  return ok;
}
/* 캔버스 장면 — 엔진이 준비되면 붙이고, 컴포넌트가 내려가면 정리한다(타이머 · 관찰자 · rAF) */
function useScene(cv, name, state) {
  const ready = React.useContext(AXReady).city;
  const ctl = React.useRef(null),latest = React.useRef(state);
  latest.current = state; /* 엔진이 늦게 오면 그때의 화면 상태로 붙인다 */
  React.useEffect(() => {
    if (!ready || !window.City) return;
    ctl.current = window.City.mount(cv.current, name, { state: latest.current || {} });
    return () => {if (ctl.current) ctl.current.destroy();ctl.current = null;};
  }, [ready]);
  return ctl;
}

/* ---------------------------------------------------------------- 법률 AX 상태 — 상세 시연(legal-ax.html)과 같은 탭 저장소를 쓴다 */
const LAX_KEY = "lax.state.v1";
function useLaxState() {
  const D = window.LAX_DATA,L = window.LAX;
  const [st, setSt] = React.useState(() => {
    const base = L.initial(D);
    try {const raw = sessionStorage.getItem(LAX_KEY);if (raw) {const s = JSON.parse(raw);if (s && s.v === base.v) return Object.assign(base, s);}} catch (e) {}
    return base;
  });
  React.useEffect(() => {try {sessionStorage.setItem(LAX_KEY, JSON.stringify(st));} catch (e) {}}, [st]);
  return [st, (a) => setSt((s) => L.reduce(s, a))];
}
const laxCase = (fid) => {const D = window.LAX_DATA;return D.cases.find((c) => c.id === D.fields.find((f) => f.id === fid).caseId);};

/* V20 개인사업 — 아뜰리에 AX(Atelier AX). 공식 사이트(atelier-ax.vercel.app · 회사 소개 · 서비스 · 작업)에 적힌 사실만.
 * 고객 실적 · 성과 수치 · 후기는 싣지 않는다(공식 사이트 원칙과 같음). 이전 근무처(법무법인)는 아뜰리에 AX 의 고객 · 협력 기관이 아니다 */
const ATELIER = {
  url: "https://atelier-ax.vercel.app/",
  facts: [["상호", "아뜰리에 AX (Atelier AX)"], ["형태", "개인사업자 · 2026년 사업자등록"], ["주요 사업", "경영컨설팅 · AI 전환(AX) · 프로세스 혁신(PI) · 업무 자동화 · AI 소프트웨어 개발"], ["소재지", "서울"]],
  services: [
  ["01", "AX 전략 · 업무 진단", "어디부터 AI를 적용해야 하는지, 근거를 갖고 정합니다."],
  ["02", "AI 워크플로 자동화", "반복되는 정리 · 전달 · 입력을, 기록이 남는 자동화로 바꿉니다."],
  ["03", "AI 제품 · 소프트웨어 개발", "업무에 맞는 도구가 없을 때, 직접 만들어 운영까지 넘깁니다."],
  ["04", "AI 거버넌스 · 운영 신뢰성", "AI가 한 일을 누가 확인했는지, 어디서 멈추는지 정해 둡니다."]],

  steps: ["기획", "설계", "제작", "검증", "검토", "공개"]
};
function AtelierSection() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "atelier", ref: ref, className: "atl", "aria-labelledby": "atl-h" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement("header", { className: "atl__head reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "atl__k font-ko" }, /*#__PURE__*/React.createElement("span", { className: "atl__badge" }, "\uAC1C\uC778\uC0AC\uC5C5"), " \uC9C1\uC811 \uC6B4\uC601\uD558\uB294 AX \uCEE8\uC124\uD305 \uC2A4\uD29C\uB514\uC624"), /*#__PURE__*/
    React.createElement("h2", { id: "atl-h", className: "atl__t font-ko" }, "\uC544\uB730\uB9AC\uC5D0 AX \u2014 \uC5C5\uBB34\uB97C \uB2E4\uC2DC \uC124\uACC4\uD558\uACE0,", /*#__PURE__*/React.createElement("br", null), "\uC791\uB3D9\uD558\uB294 AI\uAE4C\uC9C0."), /*#__PURE__*/
    React.createElement("p", { className: "atl__lead font-ko" }, "2026\uB144 \uC11C\uC6B8\uC5D0\uC11C \uAC1C\uC778\uC0AC\uC5C5\uC790\uB85C \uCD9C\uBC94\uD55C 1\uC778 AX \uCEE8\uC124\uD305 \uC2A4\uD29C\uB514\uC624\uC758 \uB300\uD45C\uC785\uB2C8\uB2E4. \uAE30\uC5C5\uC758 \uC5C5\uBB34\uB97C \uC9C4\uB2E8\uD558\uACE0, AI\uC640 \uC790\uB3D9\uD654\uB97C \uACB0\uD569\uD574 \uC2E4\uC81C\uB85C \uC6B4\uC601\uD560 \uC218 \uC788\uB294 \uC2DC\uC2A4\uD15C\uC73C\uB85C \uAD6C\uD604\uD569\uB2C8\uB2E4."), /*#__PURE__*/
    React.createElement("p", { className: "atl__motto font-myeongjo" }, "\u201C\uAE30\uD68D\uD55C \uC0AC\uB78C\uC774 \uB9CC\uB4E4\uACE0, \uB9CC\uB4E0 \uC0AC\uB78C\uC774 \uC124\uBA85\uD569\uB2C8\uB2E4.\u201D")
    ), /*#__PURE__*/
    React.createElement("div", { className: "atl__grid" }, /*#__PURE__*/
    React.createElement("figure", { className: "atl__shot atl__shot--home reveal" }, /*#__PURE__*/
    React.createElement("a", { href: ATELIER.url, target: "_blank", rel: "noreferrer", "aria-label": "\uC544\uB730\uB9AC\uC5D0 AX \uACF5\uC2DD \uC0AC\uC774\uD2B8 \uC5F4\uAE30" }, /*#__PURE__*/
    React.createElement("img", { src: "images/atelier/home-1280.jpg", alt: "\uC544\uB730\uB9AC\uC5D0 AX \uACF5\uC2DD \uC0AC\uC774\uD2B8 \uCCAB \uD654\uBA74 \u2014 \u2018\uC5C5\uBB34\uB97C \uB2E4\uC2DC \uC124\uACC4\uD558\uACE0, \uC791\uB3D9\uD558\uB294 AI\uAE4C\uC9C0.\u2019", width: "1280", height: "800", loading: "lazy", decoding: "async" })
    ), /*#__PURE__*/
    React.createElement("figcaption", { className: "font-ko" }, "\uACF5\uC2DD \uC0AC\uC774\uD2B8 \xB7 atelier-ax.vercel.app")
    ), /*#__PURE__*/
    React.createElement("ol", { className: "atl__svc reveal" },
    ATELIER.services.map(([n, t, d]) => /*#__PURE__*/
    React.createElement("li", { key: n }, /*#__PURE__*/React.createElement("b", { className: "font-sans" }, n), /*#__PURE__*/React.createElement("h3", { className: "font-ko" }, t), /*#__PURE__*/React.createElement("p", { className: "font-ko" }, d))
    )
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "atl__studio reveal" }, /*#__PURE__*/
    React.createElement("figure", { className: "atl__shot" }, /*#__PURE__*/
    React.createElement("a", { href: ATELIER.url + "studio/", target: "_blank", rel: "noreferrer", "aria-label": "Atelier AX Studio Demo \uC5F4\uAE30" }, /*#__PURE__*/
    React.createElement("img", { src: "images/atelier/studio-1280.jpg", alt: "Atelier AX Studio Demo \u2014 \uC544\uC774\uB514\uC5B4\uB97C \uC124\uBA85\uD558\uBA74 AI \uD300\uC774 \uAE30\uD68D\uBD80\uD130 \uAC80\uC99D\uAE4C\uC9C0 \uB2E8\uACC4\uBCC4\uB85C \uBCF4\uC5EC \uC8FC\uB294 \uACF5\uAC1C \uC2DC\uC5F0", width: "1280", height: "800", loading: "lazy", decoding: "async" })
    ), /*#__PURE__*/
    React.createElement("figcaption", { className: "font-ko" }, "\uC2A4\uD29C\uB514\uC624 \uC2DC\uC5F0 \xB7 \uAC00\uC0C1 \uB370\uC774\uD130")
    ), /*#__PURE__*/
    React.createElement("div", { className: "atl__studio-txt" }, /*#__PURE__*/
    React.createElement("p", { className: "atl__k2 font-ko" }, "\uC2A4\uD29C\uB514\uC624 \uC2DC\uC5F0"), /*#__PURE__*/
    React.createElement("h3", { className: "font-ko" }, "AI \uD300\uC774 \uC77C\uD558\uB294 \uACFC\uC815\uC744 \uC9C1\uC811 \uC870\uC791\uD574 \uBCF4\uB294 \uC2DC\uC5F0"), /*#__PURE__*/
    React.createElement("ol", { className: "atl__steps font-ko" }, ATELIER.steps.map((s, i) => /*#__PURE__*/React.createElement("li", { key: s }, /*#__PURE__*/React.createElement("i", { className: "font-sans" }, i + 1), s))), /*#__PURE__*/
    React.createElement("p", { className: "atl__gate font-ko" }, /*#__PURE__*/React.createElement("b", null, "\uC0AC\uB78C\uC774 \uC2B9\uC778\uD558\uB294 \uAD00\uBB38 4\uACF3"), " \u2014 AI\uB294 \uC2E4\uD589\uD558\uACE0, \uC0AC\uB78C\uC740 \uC2B9\uC778\uD558\uBA70, \uBAA8\uB4E0 \uB2E8\uACC4\uAC00 \uAE30\uB85D\uC73C\uB85C \uB0A8\uC2B5\uB2C8\uB2E4.")
    )
    ), /*#__PURE__*/
    React.createElement("dl", { className: "atl__facts font-ko reveal" },
    ATELIER.facts.map(([k, v]) => /*#__PURE__*/React.createElement("div", { key: k }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v)))
    ), /*#__PURE__*/
    React.createElement("p", { className: "atl__acts reveal" }, /*#__PURE__*/
    React.createElement("a", { className: "btn atl__go", href: ATELIER.url, target: "_blank", rel: "noreferrer" }, "\uACF5\uC2DD \uC0AC\uC774\uD2B8 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 14 })), /*#__PURE__*/
    React.createElement("a", { className: "btn btn--ghost", href: ATELIER.url + "studio/", target: "_blank", rel: "noreferrer" }, "\uC2A4\uD29C\uB514\uC624 \uC2DC\uC5F0 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 14 })), /*#__PURE__*/
    React.createElement("a", { className: "btn btn--ghost", href: ATELIER.url + "contact/", target: "_blank", rel: "noreferrer" }, "AX \uC0C1\uB2F4 \uC2E0\uCCAD ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 14 }))
    )
    )
    ));

}

/* V28 — AX 는 개요만 공개(이름 · 한 줄 · 구분). 구조 · 시연 · 검증 수치 · 실무 상세는 메일 요청으로 개별 회신.
 * 아래 Sys01–06 · AXCWindow · TrialBriefFeature · 실무 칸은 코드만 남기고 화면에는 올리지 않는다 */
const AX_ASK_MAIL = "mailto:yubin120866@gmail.com?subject=" + encodeURIComponent("[AX 상세 자료 요청] 김유빈 포트폴리오") +
"&body=" + encodeURIComponent("소속 · 성함:\n관심 있는 시스템:\n요청 목적(채용 · 협업 · 자문 등):\n");
const AX_BRIEF_GROUPS = [
{ k: "A", ko: "실무 적용", sub: "2026. 6 – 12 · 법률 AX 3종 공식 도입", items: () => [
  ["01", "법령 · 고시 변화 검토", "Regulatory change", "ax-reintel"],
  ["02", "의결 서류 요건 점검", "Resolution check", "ax-assembly"],
  ["03", "계약 변경 조항 비교", "Contract change", "ax-contract"],
  ["04", "반복 운영 업무 자동화", "Operations", "ax-ops"]] },
{ k: "B", ko: "개인 구현 · 공개 시연", sub: "가상 사건 · 규칙 기반 공개 시연", items: () => [["TB", "Trial Brief — 기일 전 1페이지 사건 브리핑", "Flagship prototype", "tb"]].concat(AX_SYSTEMS.filter((x) => x.group === "B").map((x) => [x.number, x.koreanTitle, x.englishName.split(" · ")[0], x.id])) },
{ k: "C", ko: "범용 AX 확장", sub: AX_C_LABEL, items: () => AX_C.map((c) => [c.code, c.ko, c.en.split(" · ")[0], "ax-" + c.id]) }];

function AXCommand() {
  const [adminData, setAdminData] = React.useState(null);
  React.useEffect(() => {
    const sync = () => setAdminData(window.ykAdmin && window.ykAdmin.isUnlocked() ? window.ykAdmin.getData() : null);
    sync();
    window.addEventListener("yk:admin-change", sync);
    return () => window.removeEventListener("yk:admin-change", sync);
  }, []);
  return (/*#__PURE__*/
    React.createElement("section", { id: "ax-desk", className: "axc axc--brief", "aria-labelledby": "axc-title" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap axc__wrap" }, /*#__PURE__*/
    React.createElement("header", { className: "axc__mast" }, /*#__PURE__*/
    React.createElement("p", { className: "axc__k font-ko" }, "03 \uBC95\uB960 AI \uC804\uD658 \xB7 AX"), /*#__PURE__*/
    React.createElement("h2", { id: "axc-title", className: "axc__title" }, /*#__PURE__*/React.createElement("span", { className: "font-ko" }, "\uBC18\uBCF5\uC740 \uD504\uB85C\uADF8\uB7A8\uC5D0, \uD310\uB2E8\uC740 \uC0AC\uB78C\uC5D0\uAC8C \u2014", /*#__PURE__*/React.createElement("br", null), "\uC5C5\uBB34\uC758 \uAD6C\uC870\uB97C \uBC14\uAFB8\uB294 AX")), /*#__PURE__*/
    React.createElement("div", { className: "axc__lead font-ko" }, /*#__PURE__*/
    React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, "\uC2E4\uBB34 AX 3\uC885 \uACF5\uC2DD \uB3C4\uC785 \xB7 \uACF5\uAC1C \uC2DC\uC5F0 4\uC885 \xB7 \uBC94\uC6A9 \uD655\uC7A5 3\uC885."), " \uBC95\uB960 \uC2E4\uBB34\uC758 \uBC18\uBCF5 \uB300\uC870\uB294 \uD504\uB85C\uADF8\uB7A8\uC774 \uB9E1\uACE0, \uD310\uB2E8\uC740 \uB2F4\uB2F9\uC790\uC5D0\uAC8C \uB0A8\uAE30\uB294 \uBC29\uD5A5\uC73C\uB85C \uC5C5\uBB34 \uAD6C\uC870\uB97C \uBC14\uAFE8\uC2B5\uB2C8\uB2E4.")
    )
    ),
    adminData && /*#__PURE__*/
    React.createElement("div", { className: "axc__admin-bar font-ko", role: "region", "aria-label": "\uAD00\uB9AC\uC790 \uD574\uAE08 \uC2E4\uBB34 \uB370\uC774\uD130 \uC694\uC57D" }, /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, "GALERIE PRIV\xC9E UNLOCKED"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, "\uBE44\uACF5\uAC1C \uC2E4\uBB34 \uC544\uCE74\uC774\uBE0C\uAC00 \uC5F4\uB824 \uC788\uC2B5\uB2C8\uB2E4.")), /*#__PURE__*/
    React.createElement("div", { className: "axc__admin-btns" }, /*#__PURE__*/
    React.createElement("button", { type: "button", onClick: () => {window.location.href = "vault.html";} }, "\uC804\uC2DC\uAD00 \uC785\uC7A5 \u2192"), /*#__PURE__*/
    React.createElement("button", { type: "button", onClick: () => window.ykAdmin && window.ykAdmin.lock() }, "\uC7A0\uAE08")
    )
    ), /*#__PURE__*/

    React.createElement("div", { className: "axb", id: "trial-brief" },
    AX_BRIEF_GROUPS.map((g) => /*#__PURE__*/
    React.createElement("div", { key: g.k, className: "axb__col axb__col--" + g.k.toLowerCase() },
    g.k === "C" && /*#__PURE__*/React.createElement("span", { id: "ax-c", className: "axb__anchor", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("p", { className: "axb__h font-ko" }, /*#__PURE__*/React.createElement("b", { className: "axc__st axc__st--" + g.k.toLowerCase() }, g.k), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", null, g.ko), /*#__PURE__*/React.createElement("em", null, g.sub))), /*#__PURE__*/
    React.createElement("ol", null,
    g.items().map(([n, t, en, id]) => /*#__PURE__*/
    React.createElement("li", { key: t, id: id }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, n), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("strong", { className: "font-ko" }, t), g.lock && /*#__PURE__*/React.createElement("i", { className: "axb__veil font-ko", "aria-label": "\uAD6C\uC870 \xB7 \uACB0\uACFC\uB294 \uBE44\uACF5\uAC1C" }, /*#__PURE__*/React.createElement("u", { "aria-hidden": "true" }, "\uAD6C\uC870 \xB7 \uACB0\uACFC \u25AE\u25AE\u25AE\u25AE\u25AE\u25AE \u25AE\u25AE\u25AE\u25AE"), /*#__PURE__*/React.createElement("small", null, "\uBA54\uC77C\uB85C \uC694\uCCAD"))))
    )
    )
    )
    )
    )
    )
    ));

}
/* C — 범용 AX 확장 3종. 콘솔에서 고르면 그 자리에서 실제 앱이 창(iframe)으로 뜬다. 수치 칸은 AX_C(=ax/eval-report.json) 그대로 */
function AXCWindow({ c }) {
  const proof = axcProof(c);
  return (/*#__PURE__*/
    React.createElement("div", { className: "axc__main axc__main--c" }, /*#__PURE__*/
    React.createElement("header", { className: "axc__mh" }, /*#__PURE__*/
    React.createElement("p", { className: "font-sans" }, /*#__PURE__*/React.createElement("b", null, c.code), " ", c.en, /*#__PURE__*/React.createElement("span", { className: "axc__tag axc__tag--c font-ko" }, AX_C_LABEL)), /*#__PURE__*/
    React.createElement("h3", { className: "font-ko" }, c.ko), /*#__PURE__*/
    React.createElement("p", { className: "axc__line font-ko" }, c.line), /*#__PURE__*/
    React.createElement("p", { className: "axc__badges font-ko" }, c.tests ? /*#__PURE__*/React.createElement("span", null, "npm test ", c.tests.passed, "/", c.tests.total) : /*#__PURE__*/React.createElement("span", null, "\uD14C\uC2A4\uD2B8 \uC900\uBE44 \uC911"), proof ? /*#__PURE__*/React.createElement("span", null, proof) : null, /*#__PURE__*/React.createElement("i", { className: "cx__kind cx__kind--demo" }, "\uAC1C\uC778 \uACF5\uAC1C \uC2DC\uC5F0"))
    ),
    c.url ? /*#__PURE__*/
    React.createElement("div", { className: "axc__win", key: c.id }, /*#__PURE__*/
    React.createElement("p", { className: "axc__win-bar", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("span", { className: "font-sans" }, c.url)), /*#__PURE__*/
    React.createElement("iframe", { src: c.url, title: c.ko + " — 실제 앱(가상 데이터)", loading: "lazy" })
    ) : /*#__PURE__*/
    React.createElement("p", { className: "axc__wait font-ko" }, "\uBC30\uD3EC \uC900\uBE44 \uC911"), /*#__PURE__*/
    React.createElement("p", { className: "axc__links font-ko" },
    c.url && /*#__PURE__*/React.createElement("a", { className: "axc__go", href: c.url, "data-win": true }, "\uD06C\uAC8C \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 })), /*#__PURE__*/
    React.createElement("span", null, "\uBAA8\uB4E0 \uB370\uC774\uD130\uB294 \uAC00\uC0C1 \xB7 \uC678\uBD80 AI \uD638\uCD9C \uC5C6\uC74C \xB7 \uBC95\uBB34\uBC95\uC778 \uB3C4\uC785 \uC544\uB2D8 \xB7 ", /*#__PURE__*/React.createElement("a", { href: "ax/eval-report.json", "data-win": true }, "\uD14C\uC2A4\uD2B8 \uB9AC\uD3EC\uD2B8"))
    )
    ));

}
/* 대표 프로젝트 — Trial Brief (개인 구현 시제품 · 법무법인 도입 아님). 성과 칸에는 테스트로 확인한 것만 */
const TB_CARD = {
  cat: "법률 AX · 업무혁신 · 제품기획",
  title: "재판 준비 업무를 한 장의 브리핑으로 구조화",
  desc: "사건기록과 기일 준비사항을 연결해 변호사가 핵심 쟁점 · 증거 · 미결 과제를 빠르게 확인할 수 있는 1페이지 브리핑 시스템을 설계 · 구현한 프로젝트",
  line: "사건기록 · 기일 준비 → 쟁점 · 증거 · 미결 과제 1페이지 브리핑",
  badges: ["불일치 · 누락 15건 전수 검출", "그 밖의 표시 0건", "A4 1장 PDF"],
  roles: ["법률 실무 프로세스 분석", "사건 데이터 · 정보구조 설계", "근거 기반 요약 · 정합성 검증", "사용자 중심 인터페이스 구현", "자동화 테스트 · 품질관리"],
  proof: ["가상 민사사건 3건 — 문서 등록부터 A4 1장 PDF 출력까지 브라우저 자동 테스트 통과(Chromium · WebKit)", "넣어 둔 문서 불일치 · 누락 15건 모두 검출, 그 밖의 항목 표시 0건(테스트 자료 기준)", "실무 도입 · 시간 단축 효과는 측정하지 않음(미도입)"]
};
function TrialBriefFeature() {
  return (/*#__PURE__*/
    React.createElement("article", { id: "trial-brief", className: "axc__tb", "aria-labelledby": "tb-card-h" }, /*#__PURE__*/
    React.createElement("a", { className: "axc__tb-shot", href: "trial-brief.html#case=TB-CV-01&view=brief", "aria-label": "Trial Brief 1\uD398\uC774\uC9C0 \uBE0C\uB9AC\uD551 \uD654\uBA74 \uC5F4\uAE30" }, /*#__PURE__*/
    React.createElement("picture", null, /*#__PURE__*/
    React.createElement("source", { media: "(max-width: 760px)", type: "image/avif", srcSet: "images/product/tb-brief-m600.avif" }), /*#__PURE__*/
    React.createElement("source", { media: "(max-width: 760px)", type: "image/webp", srcSet: "images/product/tb-brief-m600.webp" }), /*#__PURE__*/
    React.createElement("source", { type: "image/avif", srcSet: "images/product/tb-brief-720.avif 720w, images/product/tb-brief-1280.avif 1280w", sizes: "(max-width: 860px) 92vw, 40vw" }), /*#__PURE__*/
    React.createElement("img", { src: "images/product/tb-brief-720.webp", srcSet: "images/product/tb-brief-720.webp 720w, images/product/tb-brief-1280.webp 1280w", sizes: "(max-width: 860px) 92vw, 40vw", alt: "Trial Brief \u2014 \uAC00\uC0C1 \uB204\uC218 \uC190\uD574\uBC30\uC0C1 \uC0AC\uAC74\uC758 A4 1\uC7A5 \uBE0C\uB9AC\uD551: \uAE30\uC77C \xB7 \uC0AC\uAC74 \uC694\uC57D \xB7 \uD575\uC2EC \uC7C1\uC810 \xB7 \uC99D\uAC70 \xB7 \uC704\uD5D8 \xB7 \uAC80\uD1A0 \uC0C1\uD0DC", width: "1280", height: "1818", loading: "lazy", decoding: "async" })
    ), /*#__PURE__*/
    React.createElement("span", { className: "font-ko" }, "\uC2E4\uC81C \uC2DC\uC81C\uD488 \uD654\uBA74 \xB7 \uAC00\uC0C1 \uC0AC\uAC74")
    ), /*#__PURE__*/
    React.createElement("div", { className: "axc__tb-txt font-ko" }, /*#__PURE__*/
    React.createElement("p", { className: "axc__tb-k" }, /*#__PURE__*/React.createElement("b", null, "\uB300\uD45C \uD504\uB85C\uC81D\uD2B8"), TB_CARD.cat, /*#__PURE__*/React.createElement("span", { className: "axc__tag axc__tag--b" }, "\uAC1C\uC778 \uAD6C\uD604 \uC2DC\uC81C\uD488 \xB7 \uBC95\uBB34\uBC95\uC778 \uB3C4\uC785 \uC544\uB2D8")), /*#__PURE__*/
    React.createElement("h3", { id: "tb-card-h" }, /*#__PURE__*/React.createElement("span", { className: "font-sans", lang: "en" }, "Trial Brief"), TB_CARD.title), /*#__PURE__*/
    React.createElement("p", { className: "axc__line" }, TB_CARD.line), /*#__PURE__*/
    React.createElement("p", { className: "axc__badges" }, TB_CARD.badges.map((b) => /*#__PURE__*/React.createElement("span", { key: b }, b)), /*#__PURE__*/React.createElement("i", { className: "cx__kind cx__kind--demo" }, "\uAC1C\uC778 \uACF5\uAC1C \uC2DC\uC5F0")), /*#__PURE__*/
    React.createElement("details", { className: "axc__more" }, /*#__PURE__*/
    React.createElement("summary", null, "\uB2F4\uB2F9 \xB7 \uAE30\uC5EC \xB7 \uAC80\uC99D \uC0C1\uC138"), /*#__PURE__*/
    React.createElement("p", { className: "axc__tb-d" }, TB_CARD.desc), /*#__PURE__*/
    React.createElement("dl", { className: "axc__tb-dl" }, /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\uB2F4\uB2F9"), /*#__PURE__*/React.createElement("dd", null, "\uAC1C\uC778 \uD504\uB85C\uC81D\uD2B8 \xB7 \uAE30\uD68D\uBD80\uD130 \uAD6C\uD604 \xB7 \uD14C\uC2A4\uD2B8\uAE4C\uC9C0 \uB2E8\uB3C5 \uC218\uD589")), /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\uD575\uC2EC \uAE30\uC5EC"), /*#__PURE__*/React.createElement("dd", null, /*#__PURE__*/React.createElement("ul", null, TB_CARD.roles.map((r) => /*#__PURE__*/React.createElement("li", { key: r }, r))))), /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\uAC80\uC99D"), /*#__PURE__*/React.createElement("dd", null, /*#__PURE__*/React.createElement("ul", null, TB_CARD.proof.map((r) => /*#__PURE__*/React.createElement("li", { key: r }, r))))), /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\uC0C1\uD0DC"), /*#__PURE__*/React.createElement("dd", null, "\uACF5\uAC1C \uC2DC\uC81C\uD488 \u2014 \uADDC\uCE59 \uAE30\uBC18 \xB7 AI \uBAA8\uB378 \uBBF8\uC0AC\uC6A9 \xB7 \uC2E4\uC81C \uC0AC\uAC74\uC790\uB8CC \uC5C6\uC74C"))
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "axc__tb-flow" }, "\uC0AC\uAC74 \uC120\uD0DD \u2192 \uC790\uB8CC \uD655\uC778 \u2192 \uBD88\uC77C\uCE58 \uD0D0\uC9C0 \u2192 \uB2F4\uB2F9\uC790 \uAC80\uD1A0 \u2192 1\uD398\uC774\uC9C0 \uBE0C\uB9AC\uD551 \u2192 PDF \uCD9C\uB825"), /*#__PURE__*/
    React.createElement("p", { className: "axc__links" }, /*#__PURE__*/React.createElement("a", { className: "axc__go", href: "trial-brief.html" }, "\uC2DC\uC81C\uD488 \uC9C1\uC811 \uC368 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 })), /*#__PURE__*/React.createElement("a", { className: "axc__go axc__go--ghost", href: "trial-brief.html#tb-case" }, "\uD504\uB85C\uC81D\uD2B8 \uAC1C\uC694(\uBB38\uC81C \u2192 \uD655\uC7A5)"))
    )
    ));

}
const AXWait = ({ t }) => /*#__PURE__*/React.createElement("p", { className: "axc__wait font-ko" }, t || "시연을 불러오는 중입니다…");

/* 01 — 가상 사업지 · 규제 레이어 (건축 · 공간정보) */
function Sys01() {
  const cv = React.useRef(null);
  const [site, setSite] = React.useState(0);
  const [lay, setLay] = React.useState(2);
  const [req, setReq] = React.useState({});
  const ctl = useScene(cv, "reg", { site, lay, la: 1, req: req[site] ? 1 : 0 });
  const S = RE_SITES[site];
  const pickSite = (i) => {
    if (i === site) return;
    setSite(i);const c = ctl.current;
    if (c) {c.set("site", i);c.set("req", req[i] ? 1 : 0);c.set("inn", 0);c.tween("inn", 1, 1100);}
  };
  const pickLay = (i) => {setLay(i);const c = ctl.current;if (c) {c.set("lay", i);c.set("la", 0);c.tween("la", 1, 750);}};
  const ask = () => {const n = Object.assign({}, req, { [site]: !req[site] });setReq(n);if (ctl.current) ctl.current.set("req", n[site] ? 1 : 0);};
  const hot = lay === S.flag;
  return (/*#__PURE__*/
    React.createElement("div", { className: "ax1" }, /*#__PURE__*/
    React.createElement("div", { className: "ax1__left" }, /*#__PURE__*/
    React.createElement("div", { className: "ax1__board" }, /*#__PURE__*/
    React.createElement("canvas", { ref: cv, "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("p", { className: "ax-fic font-ko" }, "\uAC00\uC0C1 \uC0AC\uC5C5\uC9C0 \xB7 \uAC1C\uB150 \uBAA8\uD615 \u2014 \uC2E4\uC81C \uC9C0\uBC88 \xB7 \uC6A9\uB3C4\uC9C0\uC5ED \xB7 \uB3C4\uC2DC\uACC4\uD68D\uC774 \uC544\uB2D9\uB2C8\uB2E4")
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax1__sites font-ko", role: "group", "aria-label": "\uAC00\uC0C1 \uC0AC\uC5C5\uC9C0 \uACE0\uB974\uAE30" },
    RE_SITES.map((x, i) => /*#__PURE__*/React.createElement("button", { key: x.k, type: "button", "aria-pressed": i === site, onClick: () => pickSite(i) }, /*#__PURE__*/React.createElement("b", null, "\uC0AC\uC5C5\uC9C0 ", x.k), /*#__PURE__*/React.createElement("span", null, x.type.replace("(가상)", ""))))
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax1__side font-ko" }, /*#__PURE__*/
    React.createElement("p", { className: "ax1__site" }, /*#__PURE__*/React.createElement("b", null, "\uAC00\uC0C1 \uC0AC\uC5C5\uC9C0 ", S.k), S.type), /*#__PURE__*/
    React.createElement("ol", { className: "ax1__stages", "aria-label": "\uC0AC\uC5C5 \uB2E8\uACC4(\uAC00\uC0C1)" }, RE_STAGES.map((t, i) => /*#__PURE__*/React.createElement("li", { key: t, className: i < S.stage ? "is-done" : i === S.stage ? "is-now" : "" }, t))), /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uADDC\uC81C \uB808\uC774\uC5B4 \u2014 \uB204\uB974\uBA74 \uBD80\uC9C0\uC758 \uD574\uB2F9 \uBD80\uBD84\uC774 \uD45C\uC2DC\uB429\uB2C8\uB2E4"), /*#__PURE__*/
    React.createElement("div", { className: "ax1__layers", role: "group", "aria-label": "\uADDC\uC81C \uB808\uC774\uC5B4" },
    RE_LAYERS.map((Ly, i) => /*#__PURE__*/
    React.createElement("button", { key: Ly.ko, type: "button", "aria-pressed": i === lay, onClick: () => pickLay(i) }, /*#__PURE__*/
    React.createElement("span", null, /*#__PURE__*/React.createElement("b", null, Ly.ko), /*#__PURE__*/React.createElement("em", null, Ly.src)), i === S.flag && /*#__PURE__*/React.createElement("i", null, "\uBCC0\uACBD \uAC10\uC9C0")
    )
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "ax1__where" }, /*#__PURE__*/React.createElement("b", null, RE_LAYERS[lay].ko), " \xB7 ", RE_LAYERS[lay].where), /*#__PURE__*/
    React.createElement("div", { className: "ax1__cand" + (hot ? " is-hot" : "") }, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uBCC0\uACBD \uAC10\uC9C0 \uD6C4\uBCF4 ", /*#__PURE__*/React.createElement("span", null, "\uAC80\uD1A0 \uB300\uC0C1 \uD45C\uC2DC \xB7 \uBC95\uC801 \uD6A8\uB825 \uD310\uB2E8 \uC544\uB2D8")), /*#__PURE__*/
    React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, S.change), "\uAD00\uB828 \uC0AC\uC5C5 \uB2E8\uACC4 \xB7 ", S.rel),
    !hot && /*#__PURE__*/React.createElement("p", { className: "ax-muted" }, "\uC774 \uD6C4\uBCF4\uB294 \u2018", RE_LAYERS[S.flag].ko, "\u2019 \uB808\uC774\uC5B4\uC5D0 \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4."), /*#__PURE__*/
    React.createElement("button", { type: "button", className: "ax-btn", "aria-pressed": !!req[site], onClick: ask }, req[site] ? "변호사 검토 요청됨(시연) — 판단 대기" : "변호사 검토 요청")
    )
    )
    ));

}

/* 02 — 가상 총회장 평면 · 의결권 대조 (건물 없이 — 평면 · 도표 · 문서 관계) */
function asmCount(ag, excl) {
  const ex = excl ? ASM.exc : [];
  const dP = ex.reduce((a, e) => a + e.dPresent, 0),dY = ex.reduce((a, e) => a + e.dYes, 0);
  const present = ASM.direct + ASM.proxy + ASM.written - dP,yes = ag.yes - dY,half = Math.floor(ASM.members / 2) + 1;
  const checks = [["출석", present, half, present >= half, "조합원 과반수 " + half + "명 이상"]];
  if (ag.rule === "twothirds") {const t = Math.ceil(ASM.members * 2 / 3);checks.push(["찬성", yes, t, yes >= t, "조합원 3분의 2 " + t + "명 이상"]);} else
  checks.push(["찬성", yes, Math.floor(present / 2) + 1, yes > present / 2, "출석 과반수 " + (Math.floor(present / 2) + 1) + "명 이상"]);
  if (ag.rule === "direct") {const t = Math.ceil(ASM.members * 0.2),d = ASM.direct;checks.push(["직접 출석", d, t, d >= t, "조합원 20% " + t + "명 이상"]);}
  return { present, yes, checks };
}
function Sys02() {
  const [ag, setAg] = React.useState(1);
  const [rule, setRule] = React.useState("R3");
  const [excl, setExcl] = React.useState(false);
  const A = ASM.agendas[ag],raw = asmCount(A, false),adj = asmCount(A, true),now = excl ? adj : raw;
  const R = ASM.rules.find((x) => x.id === rule),hits = ASM.exc.filter((e) => e.rule === rule || rule === "R5");
  const flip = raw.checks.some((c, i) => c[3] !== adj.checks[i][3]);
  /* 좌석 — 앞줄부터 직접 출석 26 · 대리 21. 서면 41 · 미출석 32 는 옆 묶음 */
  const seats = [];
  for (let row = 0; row < 5; row++) {const n = 9 + row * 2,rad = 46 + row * 22;for (let k = 0; k < n; k++) {const a = (152 - k / (n - 1) * 124) * Math.PI / 180;seats.push([200 + Math.cos(a) * rad, 30 + Math.sin(a) * rad * 0.92]);}}
  const kind = (m) => m < ASM.direct ? "direct" : m < ASM.direct + ASM.proxy ? "proxy" : m < ASM.direct + ASM.proxy + ASM.written ? "written" : "absent";
  const flagged = new Set(hits.flatMap((e) => e.seats));
  const lit = (m) => R.who === "all" || kind(m) === R.who;
  const pctW = (v) => Math.min(100, v / ASM.members * 100) + "%";
  return (/*#__PURE__*/
    React.createElement("div", { className: "ax2" }, /*#__PURE__*/
    React.createElement("div", { className: "ax2__agendas font-ko", role: "group", "aria-label": "\uAC00\uC0C1 \uC548\uAC74" },
    ASM.agendas.map((x, i) => /*#__PURE__*/React.createElement("button", { key: x.id, type: "button", "aria-pressed": i === ag, onClick: () => setAg(i) }, /*#__PURE__*/React.createElement("b", null, x.ko), /*#__PURE__*/React.createElement("em", null, "\uC2DC\uC5F0 \uADDC\uCE59 \xB7 ", ASM.ruleKo[x.rule])))
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax2__grid" }, /*#__PURE__*/
    React.createElement("figure", { className: "ax2__plan" }, /*#__PURE__*/
    React.createElement("svg", { viewBox: "0 0 400 262", role: "img", "aria-label": "가상 총회장 평면 — 조합원 " + ASM.members + "명 중 현장 " + (ASM.direct + ASM.proxy) + "석, 서면 " + ASM.written + ", 미출석 " + (ASM.members - ASM.direct - ASM.proxy - ASM.written) }, /*#__PURE__*/
    React.createElement("rect", { x: "8", y: "8", width: "384", height: "246", fill: "none", stroke: "currentColor", strokeOpacity: ".25" }), /*#__PURE__*/
    React.createElement("rect", { x: "160", y: "12", width: "80", height: "20", className: "ax2__dais" }), /*#__PURE__*/React.createElement("text", { x: "200", y: "26", textAnchor: "middle", className: "ax2__t" }, "\uB2E8\uC0C1 \xB7 \uC758\uC7A5\uC11D"), /*#__PURE__*/
    React.createElement("rect", { x: "24", y: "16", width: "70", height: "22", className: "ax2__desk" }), /*#__PURE__*/React.createElement("text", { x: "59", y: "31", textAnchor: "middle", className: "ax2__t" }, "\uC811\uC218 \xB7 \uB300\uC870"),
    seats.map((p, i) => {const m = i,inHall = m < ASM.direct + ASM.proxy;const k = inHall ? kind(m) : "empty";return (/*#__PURE__*/
        React.createElement("g", { key: i, className: "ax2__seat ax2__seat--" + k + (inHall && lit(m) ? " is-lit" : "") + (flagged.has(m) ? " is-flag" : "") }, /*#__PURE__*/React.createElement("circle", { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: "5" })));
    }), /*#__PURE__*/
    React.createElement("g", { className: "ax2__tray" }, /*#__PURE__*/React.createElement("rect", { x: "318", y: "176", width: "66", height: "70" }), /*#__PURE__*/React.createElement("text", { x: "351", y: "194", textAnchor: "middle", className: "ax2__t" }, "\uC11C\uBA74\uACB0\uC758"), /*#__PURE__*/React.createElement("text", { x: "351", y: "216", textAnchor: "middle", className: "ax2__n" }, ASM.written),
    hits.some((e) => e.id === "E2" || e.id === "E4") && /*#__PURE__*/React.createElement("circle", { cx: "376", cy: "184", r: "5", className: "ax2__flagdot" })), /*#__PURE__*/
    React.createElement("g", { className: "ax2__tray ax2__tray--abs" }, /*#__PURE__*/React.createElement("rect", { x: "16", y: "176", width: "66", height: "70" }), /*#__PURE__*/React.createElement("text", { x: "49", y: "194", textAnchor: "middle", className: "ax2__t" }, "\uBBF8\uCD9C\uC11D"), /*#__PURE__*/React.createElement("text", { x: "49", y: "216", textAnchor: "middle", className: "ax2__n" }, ASM.members - ASM.direct - ASM.proxy - ASM.written),
    hits.some((e) => e.id === "E3") && /*#__PURE__*/React.createElement("circle", { cx: "74", cy: "184", r: "5", className: "ax2__flagdot" }))
    ), /*#__PURE__*/
    React.createElement("figcaption", { className: "font-ko" }, /*#__PURE__*/React.createElement("span", { className: "k k--d" }, "\uC9C1\uC811 \uCD9C\uC11D ", ASM.direct), /*#__PURE__*/React.createElement("span", { className: "k k--p" }, "\uB300\uB9AC(\uC704\uC784) ", ASM.proxy), /*#__PURE__*/React.createElement("span", { className: "k k--w" }, "\uC11C\uBA74 ", ASM.written), /*#__PURE__*/React.createElement("span", { className: "k k--f" }, "\uD655\uC778 \uD544\uC694 \uD45C\uC2DC"))
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax2__side font-ko" }, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uAC80\uD1A0 \uADDC\uCE59 \u2014 \uB204\uB974\uBA74 \uAD00\uB828 \uC11C\uB958 \xB7 \uC790\uB9AC\uAC00 \uD45C\uC2DC\uB429\uB2C8\uB2E4"), /*#__PURE__*/
    React.createElement("div", { className: "ax2__rules", role: "group", "aria-label": "\uAC80\uD1A0 \uADDC\uCE59" },
    ASM.rules.map((x) => /*#__PURE__*/React.createElement("button", { key: x.id, type: "button", "aria-pressed": x.id === rule, onClick: () => setRule(x.id) }, /*#__PURE__*/React.createElement("code", null, x.id), x.ko))
    ), /*#__PURE__*/
    React.createElement("p", { className: "ax2__docs" }, /*#__PURE__*/React.createElement("b", null, "\uC0B4\uD3B4\uBCF4\uB294 \uAC00\uC0C1 \uC11C\uB958"), R.docs.map((d) => /*#__PURE__*/React.createElement("span", { key: d }, d))), /*#__PURE__*/
    React.createElement("ul", { className: "ax2__exc", "aria-label": "\uC608\uC678 \uBAA9\uB85D" },
    hits.length ? hits.map((e) => /*#__PURE__*/React.createElement("li", { key: e.id }, /*#__PURE__*/React.createElement("code", null, e.id), e.ko, /*#__PURE__*/React.createElement("i", null, "\uD655\uC778 \uD544\uC694"))) : /*#__PURE__*/React.createElement("li", { className: "ax-muted" }, "\uC774 \uADDC\uCE59\uC5D0 \uAC78\uB9B0 \uC608\uC678 \uC5C6\uC74C")
    )
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax2__q font-ko" }, /*#__PURE__*/
    React.createElement("div", { className: "ax2__qh" }, /*#__PURE__*/React.createElement("p", { className: "ax-h" }, "\uC815\uC871\uC218 \xB7 \uC758\uACB0 \uB300\uC870 \u2014 ", A.ko), /*#__PURE__*/
    React.createElement("label", { className: "ax-switch" }, /*#__PURE__*/React.createElement("input", { type: "checkbox", checked: excl, onChange: (e) => setExcl(e.target.checked) }), "\uC608\uC678 4\uAC74\uC744 \uBE7C\uACE0 \uB2E4\uC2DC \uB300\uC870")),
    now.checks.map(([k, v, t, ok, ko], i) => /*#__PURE__*/
    React.createElement("div", { key: k, className: "ax2__bar" }, /*#__PURE__*/
    React.createElement("span", { className: "ax2__bl" }, /*#__PURE__*/React.createElement("b", null, k), v, "\uBA85 ", /*#__PURE__*/React.createElement("em", null, "\uAE30\uC900 ", ko)), /*#__PURE__*/
    React.createElement("span", { className: "ax2__track" }, /*#__PURE__*/React.createElement("i", { style: { width: pctW(v) } }), /*#__PURE__*/React.createElement("s", { style: { left: pctW(t) } })), /*#__PURE__*/
    React.createElement("span", { className: "ax2__res" + (ok ? "" : " is-no") }, ok ? "기준 충족(기계 대조)" : "기준 미달(기계 대조)", raw.checks[i][3] !== adj.checks[i][3] ? " · 예외에 따라 달라짐" : "")
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "ax2__verdict" + (flip ? " is-hot" : "") }, flip ? "확인 필요 — 예외를 반영하는지에 따라 대조 결과가 달라집니다. 효력 판단은 변호사의 몫입니다." : "확인 필요 — 예외 목록(통지 · 명부 · 위임장 · 중복)을 사람이 확인해야 합니다. 시스템은 결의의 효력을 정하지 않습니다."), /*#__PURE__*/
    React.createElement("p", { className: "ax-muted" }, "\uC815\uC871\uC218 \uAE30\uC900\uC740 \uC2DC\uC5F0\uC6A9 \uAC00\uC0C1 \uC815\uAD00\uC758 \uADDC\uCE59\uC785\uB2C8\uB2E4. \uC2E4\uC81C \uC758\uACB0 \uC694\uAC74\uC740 \u300C\uB3C4\uC2DC \uBC0F \uC8FC\uAC70\uD658\uACBD\uC815\uBE44\uBC95\u300D\uACFC \uD574\uB2F9 \uC870\uD569 \uC815\uAD00\uC744 \uD655\uC778\uD574\uC57C \uD569\uB2C8\uB2E4.")
    )
    ));

}

/* 03 — 12층 → 15층 설계 변경과 공사도급계약 조항(가상) — 가장 정교한 건축 모형 */
const AX03_STEP = { scope: 0.05, cost: 0.3, design: 0.55, delay: 0.8 };
function Sys03() {
  const { lax } = React.useContext(AXReady);
  const cv = React.useRef(null);
  const [v, setV] = React.useState(0);
  const [pick, setPick] = React.useState("");
  const rows = lax ? window.LAX.diffContract(window.LAX_DATA.contracts.find((k) => k.id === "construction")) : [];
  const on = (r) => r.op !== "same" && v / 100 >= (AX03_STEP[r.key] == null ? 2 : AX03_STEP[r.key]);
  const hl = pick; /* 손잡이로는 조항이 차례로 켜지고(is-on), 카메라는 늘어난 층을 본다. 조항을 누르면 그 조항이 걸리는 곳으로 */
  const ctl = useScene(cv, "build", { s: v / 100, hl });
  React.useEffect(() => {if (ctl.current) ctl.current.set("hl", hl);}, [hl]);
  const setS = (x) => {setV(x);if (ctl.current) ctl.current.set("s", x / 100);};
  const toEnd = (to) => {setPick("");if (ctl.current) {ctl.current.tween("s", to / 100, 1100);}setV(to);};
  const after = v >= 50;
  return (/*#__PURE__*/
    React.createElement("div", { className: "ax3" }, /*#__PURE__*/
    React.createElement("div", { className: "ax3__board" }, /*#__PURE__*/
    React.createElement("canvas", { ref: cv, "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("p", { className: "ax-fic font-ko" }, "\uAC00\uC0C1 \uAC74\uCD95\uBB3C \xB7 \uAC1C\uB150 \uBAA8\uD615 \u2014 \uC2E4\uC81C \uC124\uACC4 \xB7 \uACC4\uC57D\uC774 \uC544\uB2D9\uB2C8\uB2E4")
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax3__ctl font-ko" }, /*#__PURE__*/
    React.createElement("button", { type: "button", "aria-pressed": v === 0, onClick: () => toEnd(0) }, "\uBCC0\uACBD \uC804 \xB7 12\uCE35"), /*#__PURE__*/
    React.createElement("input", { type: "range", min: "0", max: "100", value: v, onChange: (e) => {setPick("");setS(+e.target.value);}, "aria-label": "\uC124\uACC4 \uBCC0\uACBD \uC804 \u2194 \uBCC0\uACBD \uD6C4" }), /*#__PURE__*/
    React.createElement("button", { type: "button", "aria-pressed": v === 100, onClick: () => toEnd(100) }, "\uBCC0\uACBD \uD6C4 \xB7 15\uCE35")
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax3__clauses font-ko" }, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uC5F0\uACB0\uB41C \uACC4\uC57D \uC870\uD56D \u2014 ", lax ? "공사도급계약(가상) 변경 전 · 후" : "불러오는 중", " ", /*#__PURE__*/React.createElement("span", null, "\uB204\uB974\uBA74 \uAC74\uBB3C\uC758 \uD574\uB2F9 \uBD80\uBD84\uC744 \uBE44\uCDA5\uB2C8\uB2E4")),
    lax ? /*#__PURE__*/
    React.createElement("ol", null,
    rows.map((r) => {
      const lit = on(r),t = r.after || r.before;
      return (/*#__PURE__*/
        React.createElement("li", { key: r.key, className: (lit ? "is-on" : "") + (hl === r.key ? " is-sel" : "") + (r.op === "same" ? " is-same" : "") }, /*#__PURE__*/
        React.createElement("button", { type: "button", "aria-pressed": hl === r.key, onClick: () => setPick(pick === r.key ? "" : r.key) }, /*#__PURE__*/
        React.createElement("span", { className: "ax3__no" }, t.no, " ", t.title, /*#__PURE__*/React.createElement("i", null, r.op === "same" ? "변경 없음" : lit ? "변경 · 검토 필요" : "변경 예정")), /*#__PURE__*/
        React.createElement("span", { className: "ax3__tx" }, r.op === "same" ? r.after.text : lit && after ? r.parts.filter((p) => p.op !== "del").map((p, j) => /*#__PURE__*/React.createElement("span", { key: j, className: "lx-d--" + p.op }, p.t)) : (r.before || r.after).text),
        lit && r.flags.length > 0 && /*#__PURE__*/React.createElement("span", { className: "ax3__fl" }, r.flags.map((f) => f.ko).join(" · "))
        )
        ));

    })
    ) : /*#__PURE__*/
    React.createElement(AXWait, null), /*#__PURE__*/
    React.createElement("p", { className: "ax-muted" }, "\uACF5\uC0AC\uBE44 \uC99D\uC561\uB960 \xB7 \uCC45\uC784\uC758 \uD06C\uAE30\uB294 \uACC4\uC0B0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4. \uBE44\uAD50 \uADDC\uCE59\uC740 \uC0C1\uC138 \uC2DC\uC5F0\uC758 \uACC4\uC57D \uBE44\uAD50\uC640 \uAC19\uC2B5\uB2C8\uB2E4.")
    )
    ));

}

/* 04 — 주장 → 증거 → 원문 문단 (legal-ax 의 사건 데이터 그대로) */
const AX_FIELDS = [["civil", "민사"], ["criminal", "형사"], ["family", "가사"]];
function Sys04() {
  const { lax } = React.useContext(AXReady);
  if (!lax) return /*#__PURE__*/React.createElement(AXWait, null);
  return /*#__PURE__*/React.createElement(Sys04In, null);
}
function Sys04In() {
  const L = window.LAX;
  const [fid, setFid] = React.useState("civil");
  const c = laxCase(fid),con = L.consistency(c);
  const [claim, setClaim] = React.useState(c.claims[0].id);
  const [ev, setEv] = React.useState(c.claims[0].evidence[0]);
  const cl = c.claims.find((x) => x.id === claim) || c.claims[0];
  const E = c.evidence.find((x) => x.id === ev) || c.evidence[0],doc = c.documents.find((d) => d.id === E.doc);
  const pickField = (f) => {setFid(f);const cc = laxCase(f);setClaim(cc.claims[0].id);setEv(cc.claims[0].evidence[0]);};
  const pickClaim = (x) => {setClaim(x.id);if (x.evidence.length) setEv(x.evidence[0]);};
  const st = (id) => con.find((k) => k.claim === id) || {};
  const party = (id) => c.participants.find((p) => p.id === id) || {};
  return (/*#__PURE__*/
    React.createElement("div", { className: "ax4 font-ko" }, /*#__PURE__*/
    React.createElement("div", { className: "axb__bar" }, /*#__PURE__*/
    React.createElement("div", { role: "group", "aria-label": "\uAC00\uC0C1 \uC0AC\uAC74 \uBD84\uC57C" }, AX_FIELDS.map(([f, t]) => /*#__PURE__*/React.createElement("button", { key: f, type: "button", "aria-pressed": f === fid, onClick: () => pickField(f) }, t))), /*#__PURE__*/
    React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, c.id), " ", c.title)
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax4__grid" }, /*#__PURE__*/
    React.createElement("section", { "aria-label": "\uC8FC\uC7A5" }, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uC8FC\uC7A5 ", /*#__PURE__*/React.createElement("span", null, "\uB204\uB974\uBA74 \uAD00\uB828 \uC99D\uAC70 \uAC15\uC870")), /*#__PURE__*/
    React.createElement("ul", { className: "ax4__claims" },
    c.claims.map((x) => {const k = st(x.id);return (/*#__PURE__*/
        React.createElement("li", { key: x.id }, /*#__PURE__*/React.createElement("button", { type: "button", "aria-pressed": x.id === claim, onClick: () => pickClaim(x) }, /*#__PURE__*/
        React.createElement("small", null, party(x.party).name), /*#__PURE__*/React.createElement("span", null, "\u201C", x.text, "\u201D"), /*#__PURE__*/
        React.createElement("i", { className: "ax-chip ax-chip--" + k.state }, k.state === "needs_check" ? "추가 검토 필요" : k.state === "matches" ? "자료 기재와 일치" : k.state === "no_rule" ? "대조할 기재 없음" : "—")
        )));
    })
    )
    ), /*#__PURE__*/
    React.createElement("section", { "aria-label": "\uC0AC\uAC74\uC758 \uD750\uB984\uACFC \uC99D\uAC70" }, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uC0AC\uAC74\uC758 \uD750\uB984 \xB7 \uC99D\uAC70 ", /*#__PURE__*/React.createElement("span", null, "\uB204\uB974\uBA74 \uC6D0\uBB38 \uBB38\uB2E8")), /*#__PURE__*/
    React.createElement("ol", { className: "ax4__tl" },
    c.events.map((e) => /*#__PURE__*/
    React.createElement("li", { key: e.id }, /*#__PURE__*/React.createElement("time", null, e.date), /*#__PURE__*/React.createElement("b", null, e.label), /*#__PURE__*/
    React.createElement("span", null, e.evidence.map((id) => {const x = c.evidence.find((k) => k.id === id);if (!x) return null;const rel = cl.evidence.includes(id);return (/*#__PURE__*/
        React.createElement("button", { key: id, type: "button", className: "ax4__ev" + (rel ? " is-rel" : "") + (id === ev ? " is-sel" : ""), "aria-pressed": id === ev, onClick: () => setEv(id) }, x.doc, " \xB6", x.loc.para));
    }))
    )
    )
    ),
    cl.evidence.filter((id) => !c.events.some((e) => e.evidence.includes(id))).length > 0 && /*#__PURE__*/
    React.createElement("p", { className: "ax4__more" }, "\uC774 \uC8FC\uC7A5\uC758 \uB2E4\uB978 \uADFC\uAC70 ", cl.evidence.filter((id) => !c.events.some((e) => e.evidence.includes(id))).map((id) => {const x = c.evidence.find((k) => k.id === id);return x ? /*#__PURE__*/React.createElement("button", { key: id, type: "button", className: "ax4__ev is-rel" + (id === ev ? " is-sel" : ""), onClick: () => setEv(id) }, x.doc, " \xB6", x.loc.para) : null;}))

    ), /*#__PURE__*/
    React.createElement("section", { "aria-label": "\uC6D0\uBB38 \uADFC\uAC70", className: "ax4__src" }, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uC6D0\uBB38 \uADFC\uAC70 ", /*#__PURE__*/React.createElement("span", null, doc.id, " \xB7 ", doc.type)), /*#__PURE__*/
    React.createElement("h4", null, doc.title), /*#__PURE__*/
    React.createElement("p", { className: "ax-muted" }, doc.date, " \xB7 ", party(doc.by).name || ""),
    doc.paras.map((p, i) => i + 1 >= E.loc.para - 1 && i + 1 <= E.loc.para + 1 ? /*#__PURE__*/React.createElement("p", { key: i, className: "ax4__para" + (i + 1 === E.loc.para ? " is-sel" : "") }, /*#__PURE__*/React.createElement("i", null, "\xB6", i + 1), p) : null), /*#__PURE__*/
    React.createElement("p", { className: "ax4__sum" }, /*#__PURE__*/React.createElement("b", null, E.id), E.summary)
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "ax-method" }, /*#__PURE__*/React.createElement("b", null, "\uADDC\uCE59 \uAE30\uBC18 \uBD84\uC11D"), /*#__PURE__*/React.createElement("b", null, "\uBB38\uC11C \uAC80\uC0C9 \xB7 \uADFC\uAC70 \uD0D0\uC0C9"), " \uBAA8\uB378 \uD638\uCD9C \uC5C6\uC74C \xB7 \u2018\uCD94\uAC00 \uAC80\uD1A0 \uD544\uC694\u2019\uB294 \uC0AC\uC2E4\uC778\uC815\uC774 \uC544\uB2D9\uB2C8\uB2E4 \xB7 ", /*#__PURE__*/React.createElement("a", { href: "legal-ax.html#task=evidence&field=" + fid }, "\uC774 \uC0AC\uAC74\uC744 \uC0C1\uC138 \uC2DC\uC5F0\uC5D0\uC11C \uC5F4\uAE30 \u2192"))
    ));

}

/* 05 — 법령 · 문서 근거 탐색 (색인된 자료만 · 요약과 원문 분리 · 기준일) */
function Sys05() {
  const { lax } = React.useContext(AXReady);
  if (!lax) return /*#__PURE__*/React.createElement(AXWait, null);
  return /*#__PURE__*/React.createElement(Sys05In, null);
}
function Sys05In() {
  const D = window.LAX_DATA,L = window.LAX,c = laxCase("civil");
  const [q, setQ] = React.useState("검수");
  const [type, setType] = React.useState("all");
  const res = L.search(D, q, type, c);
  const [sel, setSel] = React.useState(null);
  const cur = res.find((r) => r.id === sel) || res[0] || null;
  const TYPE = [["all", "전체"], ["law", "법령 조문"], ["doc", "사건 문서"], ["precedent", "판례 검색 안내"]];
  return (/*#__PURE__*/
    React.createElement("div", { className: "ax5 font-ko" }, /*#__PURE__*/
    React.createElement("div", { className: "axb__bar ax5__q" }, /*#__PURE__*/
    React.createElement("label", null, /*#__PURE__*/React.createElement("span", { className: "sr-only" }, "\uAC80\uC0C9\uC5B4"), /*#__PURE__*/React.createElement("input", { value: q, onChange: (e) => {setQ(e.target.value);setSel(null);}, placeholder: "\uC608: \uAC80\uC218 \xB7 \uC190\uD574\uBC30\uC0C1 \xB7 \uD589\uC815\uC2EC\uD310" })), /*#__PURE__*/
    React.createElement("label", null, /*#__PURE__*/React.createElement("span", { className: "sr-only" }, "\uC790\uB8CC \uC885\uB958"), /*#__PURE__*/React.createElement("select", { value: type, onChange: (e) => {setType(e.target.value);setSel(null);} }, TYPE.map(([k, t]) => /*#__PURE__*/React.createElement("option", { key: k, value: k }, t)))), /*#__PURE__*/
    React.createElement("div", { className: "ax5__chips", role: "group", "aria-label": "\uC608\uC2DC \uAC80\uC0C9\uC5B4" }, ["검수", "손해배상", "행정심판", "재산분할"].map((w) => /*#__PURE__*/React.createElement("button", { key: w, type: "button", onClick: () => {setQ(w);setSel(null);} }, w)))
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax5__grid" }, /*#__PURE__*/
    React.createElement("ul", { className: "ax5__list", "aria-label": "\uAC80\uC0C9 \uACB0\uACFC" },
    res.length ? res.slice(0, 8).map((r) => /*#__PURE__*/
    React.createElement("li", { key: r.id }, /*#__PURE__*/React.createElement("button", { type: "button", "aria-pressed": cur && cur.id === r.id, onClick: () => setSel(r.id) },
    r.kind === "doc" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("small", null, "\uC0AC\uAC74 \uBB38\uC11C \xB7 ", r.doc.id, " \xB6", r.para), /*#__PURE__*/React.createElement("b", null, r.doc.title)) : /*#__PURE__*/
    React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("small", null, r.s.type === "law" ? "법령 조문" : "판례 검색 안내"), /*#__PURE__*/React.createElement("b", null, r.s.law, " ", r.s.article, " ", r.s.title))
    ))
    ) : /*#__PURE__*/React.createElement("li", { className: "ax5__none" }, /*#__PURE__*/React.createElement("b", null, "\uAC80\uC0C9 \uACB0\uACFC \uC5C6\uC74C"), "\uC0C9\uC778\uB41C \uC608\uC2DC\uC790\uB8CC\uC5D0 \uB9DE\uB294 \uD56D\uBAA9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uC5C6\uB294 \uADFC\uAC70\uB97C \uB9CC\uB4E4\uC5B4 \uBCF4\uC5EC \uC8FC\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("article", { className: "ax5__detail", "aria-live": "polite" },
    !cur ? /*#__PURE__*/React.createElement("p", { className: "ax-muted" }, "\uC67C\uCABD\uC5D0\uC11C \uACB0\uACFC\uB97C \uACE0\uB974\uBA74 \uC6D0\uBB38\uACFC \uC694\uC57D\uC774 \uB098\uB258\uC5B4 \uB098\uC635\uB2C8\uB2E4.") : cur.kind === "doc" ? /*#__PURE__*/
    React.createElement(React.Fragment, null, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uC6D0\uBB38 \u2014 \uAC00\uC0C1 \uC0AC\uAC74 \uBB38\uC11C ", /*#__PURE__*/React.createElement("span", null, c.id)), /*#__PURE__*/
    React.createElement("h4", null, cur.doc.title), /*#__PURE__*/
    React.createElement("p", { className: "ax4__para is-sel" }, /*#__PURE__*/React.createElement("i", null, "\xB6", cur.para), cur.text), /*#__PURE__*/
    React.createElement("a", { className: "ax5__go", href: "legal-ax.html#task=evidence&field=civil" }, "\uC0AC\uAC74 \uAE30\uB85D\uC5D0\uC11C \uC774 \uBB38\uC11C \uC5F4\uAE30 \u2192")
    ) : /*#__PURE__*/

    React.createElement(React.Fragment, null, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, cur.s.law, " ", cur.s.article, " ", /*#__PURE__*/React.createElement("i", { className: "ax-chip ax-chip--" + (cur.s.verbatim ? "matches" : "needs_check") }, cur.s.verbatim ? "작성 시점 원문" : "출처 확인 필요")), /*#__PURE__*/
    React.createElement("h4", null, cur.s.title), /*#__PURE__*/
    React.createElement("div", { className: "ax5__orig" }, /*#__PURE__*/React.createElement("b", null, "\uC6D0\uBB38"), cur.s.text.map((t, i) => /*#__PURE__*/React.createElement("p", { key: i }, t))), /*#__PURE__*/
    React.createElement("p", { className: "ax5__sum" }, /*#__PURE__*/React.createElement("b", null, "\uC694\uC57D"), cur.s.summary), /*#__PURE__*/
    React.createElement("p", { className: "ax-muted" }, "\uAE30\uC900\uC77C \xB7 ", cur.s.asOf), /*#__PURE__*/
    React.createElement("a", { className: "ax5__go", href: cur.s.url, target: "_blank", rel: "noreferrer" }, cur.s.org, " \uC6D0\uBB38 \uD655\uC778 \u2197")
    )

    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "ax-method" }, /*#__PURE__*/React.createElement("b", null, "\uBB38\uC11C \uAC80\uC0C9 \xB7 \uADFC\uAC70 \uD0D0\uC0C9"), " \uD310\uB840 \uC6D0\uBB38\uC740 \uC5F0\uB3D9\uD558\uC9C0 \uC54A\uC558\uC2B5\uB2C8\uB2E4 \xB7 \uC870\uBB38\uC740 \uC62E\uAE34 \uC2DC\uC810\uC758 \uD14D\uC2A4\uD2B8\uC785\uB2C8\uB2E4 \xB7 ", /*#__PURE__*/React.createElement("a", { href: "legal-ax.html#task=research&field=civil" }, "\uC0C1\uC138 \uC2DC\uC5F0\uC5D0\uC11C \uC5F4\uAE30 \u2192"))
    ));

}

/* 06 — 사건 접수 · 기한 · 검토 (상세 시연과 같은 상태 · 같은 감사기록) */
const AX_ASSIGNEES = ["담당 변호사 A(가상)", "담당 변호사 B(가상)", "담당 변호사 C(가상)", "미지정"];
function Sys06() {
  const { lax } = React.useContext(AXReady);
  if (!lax) return /*#__PURE__*/React.createElement(AXWait, null);
  return /*#__PURE__*/React.createElement(Sys06In, null);
}
function Sys06In() {
  const D = window.LAX_DATA,L = window.LAX,c = laxCase("civil");
  const [st, act0] = useLaxState();
  const act = (a) => act0(Object.assign({ case: c.id }, a));
  const m = st.matters[c.id],miss = m.docs.filter((x) => !x).length,dl = c.matter.deadlines[0],calc = L.deadline(dl.base, dl.days);
  const log = st.audit.filter((a) => a.case === c.id).slice(0, 4);
  const iss = c.issues[0],ik = c.id + "/" + iss.id,iv = st.issues[ik] || iss.status;
  return (/*#__PURE__*/
    React.createElement("div", { className: "ax6 font-ko" }, /*#__PURE__*/
    React.createElement("div", { className: "axb__bar" }, /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, c.id), " ", c.title)), /*#__PURE__*/
    React.createElement("ol", { className: "ax6__stages", "aria-label": "\uC5C5\uBB34 \uB2E8\uACC4" }, D.stages.map((t, i) => /*#__PURE__*/React.createElement("li", { key: t, className: i < m.stage ? "is-done" : i === m.stage ? "is-now" : "" }, /*#__PURE__*/React.createElement("b", null, i + 1), t))), /*#__PURE__*/
    React.createElement("div", { className: "ax6__ctl" }, /*#__PURE__*/
    React.createElement("button", { type: "button", className: "ax-btn ax-btn--ghost", disabled: m.stage <= 0, onClick: () => act({ type: "stage", key: c.id, value: m.stage - 1, stageName: D.stages[m.stage - 1] }) }, "\u2190 \uC774\uC804 \uB2E8\uACC4"), /*#__PURE__*/
    React.createElement("span", null, "\uD604\uC7AC ", /*#__PURE__*/React.createElement("b", null, D.stages[m.stage])), /*#__PURE__*/
    React.createElement("button", { type: "button", className: "ax-btn", disabled: m.stage >= 6, onClick: () => act({ type: "stage", key: c.id, value: m.stage + 1, stageName: D.stages[m.stage + 1] }) }, "\uB2E4\uC74C \uB2E8\uACC4 \u2192")
    ), /*#__PURE__*/
    React.createElement("div", { className: "ax6__grid" }, /*#__PURE__*/
    React.createElement("section", null, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uB2F4\uB2F9\uC790"), /*#__PURE__*/
    React.createElement("select", { value: m.assignee, onChange: (e) => act({ type: "assignee", key: c.id, value: e.target.value }), "aria-label": "\uB2F4\uB2F9\uC790" }, Array.from(new Set([m.assignee].concat(AX_ASSIGNEES))).map((a) => /*#__PURE__*/React.createElement("option", { key: a }, a))), /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uAC80\uD1A0 \uC0C1\uD0DC \xB7 ", iss.title), /*#__PURE__*/
    React.createElement("select", { value: iv, onChange: (e) => act({ type: "status", key: ik, value: e.target.value, label: iss.title }), "aria-label": iss.title + " 검토 상태" }, L.STATUS.map((s) => /*#__PURE__*/React.createElement("option", { key: s.key, value: s.key }, s.ko))), /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uC774\uD574\uCDA9\uB3CC \uAC80\uD1A0"), /*#__PURE__*/
    React.createElement("button", { type: "button", className: "ax-btn ax-btn--ghost", "aria-pressed": m.conflict === "reviewed", onClick: () => act({ type: "conflict", key: c.id, value: m.conflict === "reviewed" ? "needs_check" : "reviewed" }) }, m.conflict === "reviewed" ? "담당자 확인 표시됨" : "검토 필요 — 담당자 확인 표시"), /*#__PURE__*/
    React.createElement("p", { className: "ax-muted" }, "\uC2DC\uC2A4\uD15C\uC740 \uC774\uD574\uCDA9\uB3CC\uC744 \uC790\uB3D9\uC73C\uB85C \uD310\uC815\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("section", null, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uD544\uC694 \uC11C\uB958 ", /*#__PURE__*/React.createElement("span", { className: miss ? "ax6__miss" : "" }, "\uB204\uB77D ", miss, "\uAC74")), /*#__PURE__*/
    React.createElement("ul", { className: "ax6__docs" }, c.matter.docs.map(([name], i) => /*#__PURE__*/
    React.createElement("li", { key: name }, /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("input", { type: "checkbox", checked: !!m.docs[i], onChange: (e) => act({ type: "doc", key: c.id, index: i, value: e.target.checked, label: name }) }), name, /*#__PURE__*/React.createElement("i", { className: m.docs[i] ? "is-ok" : "is-no" }, m.docs[i] ? "보유" : "누락")))
    )), /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uAE30\uD55C \xB7 \uB9C8\uAC10"), /*#__PURE__*/
    React.createElement("div", { className: "ax6__dl" }, /*#__PURE__*/React.createElement("b", null, dl.label), /*#__PURE__*/React.createElement("span", null, dl.base, " \uAE30\uC900 ", dl.days, "\uC77C \u2192 \uB2E8\uC21C \uACC4\uC0B0 ", calc.date), /*#__PURE__*/
    React.createElement("label", null, /*#__PURE__*/React.createElement("input", { type: "checkbox", checked: !!m.deadlineChecked[dl.id], onChange: (e) => act({ type: "deadline", key: c.id, id: dl.id, value: e.target.checked, label: dl.label }) }), "\uAE30\uC0B0\uC810 \xB7 \uAE30\uAC04\uC744 \uB2F4\uB2F9 \uBCC0\uD638\uC0AC\uAC00 \uD655\uC778(\uC2DC\uC5F0)"), /*#__PURE__*/
    React.createElement("em", null, calc.ko))
    ), /*#__PURE__*/
    React.createElement("section", null, /*#__PURE__*/
    React.createElement("p", { className: "ax-h" }, "\uBCC0\uACBD \uC774\uB825 ", /*#__PURE__*/React.createElement("span", null, "\uAC00\uC0C1 \uAC10\uC0AC\uAE30\uB85D")), /*#__PURE__*/
    React.createElement("ol", { className: "ax6__log" }, log.length ? log.map((a, i) => /*#__PURE__*/React.createElement("li", { key: i }, /*#__PURE__*/React.createElement("time", null, a.t.slice(5, 16).replace("T", " ")), a.text)) : /*#__PURE__*/React.createElement("li", { className: "ax-muted" }, "\uC544\uC9C1 \uBC14\uAFBC \uB0B4\uC6A9\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. \uB2F4\uB2F9\uC790 \xB7 \uC11C\uB958 \xB7 \uB2E8\uACC4\uB97C \uBC14\uAFD4 \uBCF4\uC138\uC694.")), /*#__PURE__*/
    React.createElement("button", { type: "button", className: "ax-btn ax-btn--ghost", disabled: true, title: "\uACF5\uAC1C \uC2DC\uC5F0\uC5D0\uC11C\uB294 \uC81C\uACF5\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4" }, "\uC804\uC790\uC18C\uC1A1 \uC81C\uCD9C \xB7 \uBA54\uC77C \uBC1C\uC1A1 \u2014 \uACF5\uAC1C \uC2DC\uC5F0 \uBBF8\uC81C\uACF5")
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "ax-method" }, /*#__PURE__*/React.createElement("b", null, "\uADDC\uCE59 \uAE30\uBC18 \uBD84\uC11D"), " \uC0C1\uD0DC\uB294 \uC774 \uBE0C\uB77C\uC6B0\uC800 \uD0ED\uC5D0\uB9CC \uC800\uC7A5\uB418\uACE0, \uC0C1\uC138 \uC2DC\uC5F0\uACFC \uAC19\uC740 \uAE30\uB85D\uC744 \uC501\uB2C8\uB2E4 \xB7 ", /*#__PURE__*/React.createElement("a", { href: "legal-ax.html#task=matter&field=civil" }, "\uC0C1\uC138 \uC2DC\uC5F0\uC5D0\uC11C \uC774\uC5B4 \uBCF4\uAE30 \u2192"))
    ));

}

const AX_SUPPORT = [
{ id: "ax-compensation", tag: "실무 01", title: "Compensation Analysis", ko: "공익사업 실무 자료 구조화", kind: "분석 · 발표 자료 — 세부 비공개",
  desc: "감정평가 → 보상협의 → 재결로 이어지는 절차와 쟁점을 구조화했습니다.",
  steps: [["필지 확인", "Parcel"], ["감정평가 자료", "Appraisal"], ["보상협의", "Consultation"], ["재결", "Adjudication"]] },
{ id: "ed-07", tag: "실무 02", title: "Dispatch Automation", ko: "반복 발송 업무 자동화", kind: "사내 운영 · 세부 비공개",
  desc: "반복되던 발송 절차를 자동화 · 표준화했습니다.",
  steps: [["명세서 준비", "Prepare"], ["표준 양식", "Standardize"], ["메일 발송", "Send"], ["처리 완료", "Complete"]] }];

const clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;

/* 실무 01 — 경기 OO구역 보상자료: 필지 → 감정평가 자료 → 보상협의 → 재결 (금액 · 보상액은 그리지 않는다) */
function PracticeComp({ item }) {
  const box = React.useRef(null),cv = React.useRef(null);
  const ctl = useScene(cv, "comp", {});
  const S = useStepper(ctl, 4, 1500);
  useOnce(box, () => S.play(), 0.5);
  return (/*#__PURE__*/
    React.createElement("article", { id: item.id, className: "axp axp--comp", ref: box }, /*#__PURE__*/
    React.createElement("div", { className: "axp__vis" }, /*#__PURE__*/React.createElement("canvas", { ref: cv, "aria-hidden": "true" }), /*#__PURE__*/React.createElement("span", { className: "axp__fic font-sans" }, "\uAC1C\uB150\uB3C4 \xB7 Concept")), /*#__PURE__*/
    React.createElement(PracticeText, { item: item, step: S.step, go: S.go })
    ));

}
/* 실무 02 — 네이버웍스 급여명세서: 명세서 → 표준 양식 → 메일 → 완료 (건물이 아니라 문서와 메일로) */
function PracticePayroll({ item, ed }) {
  const box = React.useRef(null),ctl = React.useRef(null);
  const S = useStepper(ctl, 4, 1300);
  useOnce(box, () => S.play(), 0.5);
  return (/*#__PURE__*/
    React.createElement("article", { id: item.id, className: "axp axp--mail", ref: box }, /*#__PURE__*/
    React.createElement("div", { className: "axp__vis nw", "data-step": S.step, "aria-hidden": "true" }, /*#__PURE__*/
    React.createElement("div", { className: "nw__docs" }, [0, 1, 2, 3, 4].map((i) => /*#__PURE__*/React.createElement("i", { key: i, style: { "--i": i } }, /*#__PURE__*/React.createElement("b", null), /*#__PURE__*/React.createElement("b", null), /*#__PURE__*/React.createElement("b", null)))), /*#__PURE__*/
    React.createElement("div", { className: "nw__tpl" }, /*#__PURE__*/React.createElement("span", { className: "font-sans" }, "TEMPLATE"), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/
    React.createElement("div", { className: "nw__mail" }, [0, 1, 2].map((i) => /*#__PURE__*/React.createElement("i", { key: i, style: { "--i": i } }))), /*#__PURE__*/
    React.createElement("div", { className: "nw__done" }, /*#__PURE__*/React.createElement("svg", { viewBox: "0 0 24 24", width: "30", height: "30" }, /*#__PURE__*/React.createElement("path", { d: "M5 12.5 10 17 19 7", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" })), /*#__PURE__*/React.createElement("span", { className: "font-sans" }, "SENT")), /*#__PURE__*/
    React.createElement("i", { className: "nw__rail" }), /*#__PURE__*/
    React.createElement("span", { className: "axp__fic font-sans" }, "\uAC1C\uB150\uB3C4 \xB7 \uC2E4\uC81C \uBA85\uC138\uC11C \uC544\uB2D8")
    ), /*#__PURE__*/
    React.createElement(PracticeText, { item: item, step: S.step, go: S.go, extra: ed.work && ed.work.slice(0, 3) })
    ));

}
function PracticeText({ item, step, go, extra }) {
  return (/*#__PURE__*/
    React.createElement("div", { className: "axp__txt" }, /*#__PURE__*/
    React.createElement("p", { className: "axp__tag font-sans" }, item.tag), /*#__PURE__*/
    React.createElement("h4", { className: "axp__title" }, /*#__PURE__*/React.createElement("span", { className: "font-sans", lang: "en" }, item.title), /*#__PURE__*/React.createElement("span", { className: "font-ko" }, item.ko)), /*#__PURE__*/
    React.createElement("p", { className: "axp__kind font-ko" }, item.kind), /*#__PURE__*/
    React.createElement("ol", { className: "axp__steps font-ko" },
    item.steps.map(([ko, en], i) => /*#__PURE__*/
    React.createElement("li", { key: ko }, /*#__PURE__*/React.createElement("button", { type: "button", "aria-current": i === step ? "step" : undefined, className: i <= step ? "is-done" : "", onClick: () => go(i) }, /*#__PURE__*/React.createElement("b", { className: "font-sans" }, pad2(i + 1)), ko))
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "axp__desc font-ko" }, item.desc),
    extra && /*#__PURE__*/React.createElement("dl", { className: "axp__work font-ko" }, extra.map(([k, v]) => /*#__PURE__*/React.createElement("div", { key: k }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v))))
    ));

}
/* 운영 흐름 — 고객 메일 자동 분류(공개 업무 화면). 개인 제품이 아니고, 급여명세서 실무와도 별개다 */
function OpsMail({ e }) {
  const box = React.useRef(null);
  const [on, setOn] = React.useState(false);
  useOnce(box, () => setOn(true), 0.4);
  const [t1, t2] = e.title.split("\n");
  return (/*#__PURE__*/
    React.createElement("div", { id: "work-systems", className: "axo" + (on ? " is-on" : ""), ref: box }, /*#__PURE__*/
    React.createElement("article", { id: "ed-" + e.n, className: "axo__card" }, /*#__PURE__*/
    React.createElement("div", { className: "axo__txt" }, /*#__PURE__*/
    React.createElement("p", { className: "axc__k font-ko" }, "\uC6B4\uC601 \uD750\uB984"), /*#__PURE__*/
    React.createElement("h4", { className: "font-ko" }, t1, /*#__PURE__*/React.createElement("small", null, t2.replace(/^—\s*/, ""))), /*#__PURE__*/
    React.createElement("p", { className: "axo__desc font-ko" }, e.desc), /*#__PURE__*/
    React.createElement("dl", { className: "axp__work font-ko" }, e.work.map(([k, v]) => /*#__PURE__*/React.createElement("div", { key: k }, /*#__PURE__*/React.createElement("dt", null, k), /*#__PURE__*/React.createElement("dd", null, v)))), /*#__PURE__*/
    React.createElement("p", { className: "axo__point font-ko" }, /*#__PURE__*/React.createElement("b", null, "\uC124\uACC4 \uC6D0\uCE59"), e.point), /*#__PURE__*/
    React.createElement("a", { href: e.url, target: "_blank", rel: "noreferrer", className: "btn btn--ghost axo__go" }, e.cta, " ", /*#__PURE__*/React.createElement(ExternalLink, { size: 15 }))
    ), /*#__PURE__*/
    React.createElement("div", { className: "axo__lanes", "aria-hidden": "true" },
    ["지금 답할 것", "오늘 안에 볼 것", "넘겨도 되는 것"].map((l, i) => /*#__PURE__*/
    React.createElement("div", { key: l, className: "axo__lane", style: { "--i": i } }, /*#__PURE__*/React.createElement("span", { className: "font-ko" }, l), [0, 1, 2].slice(0, 3 - i).map((k) => /*#__PURE__*/React.createElement("i", { key: k, style: { "--k": k } })))
    ), /*#__PURE__*/
    React.createElement("span", { className: "axp__fic font-sans" }, "\uAC1C\uB150\uB3C4 \xB7 \uC2E4\uC81C \uBA54\uC77C \uC544\uB2D8")
    )
    )
    ));

}

/* 무대(대화상자) 공통 — 스크롤 잠금 · 뒤 화면 inert · 초점 가두기 · Esc 닫기 · 닫으면 연 자리로 초점 복귀.
 * 무대는 document.body 에 붙으므로(portal) #root 전체를 inert 로 만들어도 무대는 살아 있다. */
function useStageDialog(open, panelRef, onClose) {
  const closeRef = React.useRef(onClose);
  closeRef.current = onClose;
  React.useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    const root = document.getElementById("root");
    const html = document.documentElement;
    html.classList.add("axs-lock");
    if (root) root.inert = true;
    const onKey = (ev) => {
      if (ev.key === "Escape") {ev.preventDefault();closeRef.current();return;}
      const box = panelRef.current;
      if (ev.key !== "Tab" || !box) return;
      const f = Array.prototype.filter.call(
        box.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])'),
        (n) => n.offsetParent !== null);
      if (!f.length) return;
      const first = f[0],last = f[f.length - 1],cur = document.activeElement;
      if (!box.contains(cur)) {ev.preventDefault();first.focus();} else
      if (ev.shiftKey && cur === first) {ev.preventDefault();last.focus();} else
      if (!ev.shiftKey && cur === last) {ev.preventDefault();first.focus();}
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      html.classList.remove("axs-lock");
      if (root) root.inert = false;
      if (opener && opener.focus && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, [open]);
}
const prefersCalm = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
/* FLIP — a(원래 자리)에서 b(무대)로. reverse 면 무대가 원래 자리로 돌아간다 */
function flipFrom(card, el, reverse) {
  if (!card || !el || !el.animate || prefersCalm()) {if (el) el.style.opacity = "1";return Promise.resolve();}
  const a = card.getBoundingClientRect(),b = el.getBoundingClientRect();
  const from = `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`;
  const kf = [{ transform: from, opacity: .7 }, { transform: "none", opacity: 1 }];
  return el.animate(reverse ? kf.slice().reverse() : kf, { duration: reverse ? 420 : 680, easing: "cubic-bezier(.2,.8,.2,1)", fill: "both" }).finished.catch(() => {});
}

/* ============================================================ 제품 극장 — 카드가 무대로 펼쳐지고, 실제 화면이 층층이 열린다
 * 화면은 2026. 11. 4. 각 서비스의 공개 화면을 그대로 캡처한 것(images/product). 기능 설명은 작업 카드에 적힌 사실만. */
const THEATERS = {
  "09": {
    name: "ZipCatch", url: "https://zipcatch.vercel.app", open: "집캐치 열기",
    cap: "2026. 11. 4. 실제 서비스 화면 캡처 — 화면 속 공고와 숫자는 캡처 시점의 공개 데이터입니다.",
    ruleT: "추천 원칙",
    rule: "자격 · 예산 · 선호 적합도 · 마감 긴급도를 한 점수로 섞지 않고 따로 보여 줍니다. 확인되지 않은 자격은 불충족으로 단정하지 않고, 당첨 확률은 계산하지 않습니다.",
    layers: [
    { img: "zc-home", k: "첫 화면", t: "지금 열려 있는 공고를 지도와 숫자로", d: "청약홈 분양공고와 LH 임대공고를 공공데이터 API로 모아, 지역별로 열려 있는 공고 수와 가장 가까운 마감을 먼저 보여 줍니다." },
    { img: "zc-analyze", k: "조건 입력", t: "지역 · 주거비 · 가구 조건을 차례로", d: "가입 없이 조건을 단계별로 고르면, 그 조건으로 지금 지원할 수 있는 후보를 추립니다." },
    { img: "zc-map", k: "지도 탐색", t: "보이는 범위의 공고를 바로 옆 목록으로", d: "범위(서울 · 수도권 · 전국)를 고르면 지도에 공고가 표시되고, 보이는 범위의 공고가 목록으로 정리됩니다." },
    { img: "zc-notices", k: "후보 정리", t: "마감이 가까운 순으로, 조건별로 걸러서", d: "지역 · 유형 필터로 후보를 좁히고, 관심공고 저장과 마감 알림으로 이어집니다." }]

  },
  "17": {
    name: "Atelier AX", url: "https://atelier-ax.vercel.app/", open: "관제 화면 열기",
    cap: "2026. 11. 4. 공개 시연 모드 화면 캡처 — 화면 속 직원과 업무는 시연용 가상 데이터입니다.",
    ruleT: "운영 원칙",
    rule: "에이전트가 한 일은 사람이 검증 · 승인해야 끝납니다. 시연 모드의 가상 활동은 실제 성과 지표에 합산하지 않습니다.",
    layers: [
    { img: "ax-live", k: "라이브", t: "AI 직원이 일하는 모습을 사무실처럼", d: "출근 · 작업 · 대기 상태와 진행 단계를 한 화면에서 봅니다. 공개 시연 모드는 서버 없이 이 브라우저 안에서만 돕니다." },
    { img: "ax-missions", k: "업무", t: "지시한 업무가 단계별로 넘어가는 과정", d: "업무를 지시하면 담당 직원 사이로 단계가 넘어가고, 도구 호출(웹 검색 · 파일 수정 · 코드 실행)과 인계가 실행 기록으로 남습니다." },
    { img: "ax-approvals", k: "승인", t: "사람이 승인해야 끝나는 지점", d: "정책에 걸린 작업과 결재가 필요한 산출물은 승인 센터에서 사람이 검증 · 승인합니다." },
    { img: "ax-performance", k: "성과", t: "처리 · 승인 · 반려를 직원별로", d: "종료된 업무와 최종 승인 · 반려를 직원별로 집계합니다." }]

  },
  "16": {
    name: "법조시장 한눈에", url: "https://legal-pulse-pearl.vercel.app", open: "상황판 열기",
    cap: "2026. 11. 5. 실제 서비스 화면 캡처 — 화면 속 법률안 · 법령 · 회원 수는 캡처 시점의 공개 데이터입니다.",
    ruleT: "데이터 원칙",
    rule: "출처 없는 예시 수치는 넣지 않습니다. 인증키가 없거나 수집에 실패한 값은 '인증키 필요' · '불러오지 못함'과 이유를 그대로 보여 주고, 지방회 합계가 맞지 않으면 화면에 올리지 않습니다.",
    layers: [
    { img: "lp-home", k: "요약", t: "법조 시장의 지금을 첫 화면에", d: "22대 국회 발의 법률안의 처리 현황, 개업 변호사 수, 다음 공휴일, 불변기간 만료일 계산기를 첫 화면에 모았습니다." },
    { img: "lp-redev", k: "정비사업", t: "재개발 · 재건축 법률안과 판례", d: "정비사업 법률의 국회 발의 현황과 최근 본회의 통과, 시행 예정 개정과 분쟁 판례를 함께 봅니다." },
    { img: "lp-family", k: "분야별", t: "분야마다 같은 틀로", d: "부동산 · 임대차, 가사, 상속, 형사, 노동, 기업까지 분야별로 발의 법률안 · 시행 예정 법령 · 공개 판례를 같은 틀로 보여 줍니다." },
    { img: "lp-sources", k: "출처", t: "모든 수치의 출처와 연결 상태", d: "화면의 수치를 어느 공식 출처에서 받았는지, 연결 상태와 마지막으로 받은 시각을 함께 공개합니다." }]

  },
  "12": {
    name: "국정 상황판", url: "https://gukjeong-hannune.vercel.app/", open: "상황판 열기",
    cap: "2026. 11. 5. 실제 서비스 화면 캡처 — 화면 속 기사와 지표는 캡처 시점의 공개 뉴스 · 시세입니다.",
    ruleT: "수집 원칙",
    rule: "수집이 실패해도 화면이 비지 않게 — CDN 20분 캐시와 stale-while-revalidate로 즉시 응답하고, 실패하면 저장된 스냅샷으로 대체합니다. 포털은 기사를 옮겨 실을 뿐 매체가 아니므로 출처 · 언론사 수에서 뺍니다.",
    layers: [
    { img: "gk-home", k: "오늘", t: "오늘의 국정을 첫 화면 한 장에", d: "날짜와 주요 지표, 분야별 소식을 첫 화면에 모읍니다. 섹션 필터 · 검색과 라이트 · 다크 모드를 지원합니다." },
    { img: "gk-markets", k: "시장", t: "증시 · 환율 · 원자재를 추이와 함께", d: "코스피 · 코스닥 · 환율 · 해외 지수를 등락과 함께 작은 추이 그래프(스파크라인)로 보여 줍니다." },
    { img: "gk-brief", k: "브리핑", t: "많이 다룬 소식을 세 줄로", d: "가장 많은 언론이 다룬 사안을 3줄 브리핑으로 정리하고, 24시간 보도 흐름과 분야별 보도량을 함께 보여 줍니다." },
    { img: "gk-top", k: "기사", t: "중복을 걸러 분야별로", d: "공개 뉴스 RSS를 분야별로 배정하고 중복 기사를 걸러, 언론사 원문 사진과 함께 보여 줍니다." }]

  }
};

function TheaterShot({ name, alt }) {
  const set = (ext) => `images/product/${name}-720.${ext} 720w, images/product/${name}-1280.${ext} 1280w`;
  /* 폰에서는 실제 모바일 화면 캡처를 쓴다 — 데스크톱 화면을 작게 줄여 보이지 않게 */
  return (/*#__PURE__*/
    React.createElement("picture", null, /*#__PURE__*/
    React.createElement("source", { media: "(max-width: 760px)", type: "image/avif", srcSet: `images/product/${name}-m600.avif` }), /*#__PURE__*/
    React.createElement("source", { media: "(max-width: 760px)", type: "image/webp", srcSet: `images/product/${name}-m600.webp` }), /*#__PURE__*/
    React.createElement("source", { type: "image/avif", srcSet: set("avif"), sizes: "(max-width: 860px) 92vw, 62vw" }), /*#__PURE__*/
    React.createElement("source", { type: "image/webp", srcSet: set("webp"), sizes: "(max-width: 860px) 92vw, 62vw" }), /*#__PURE__*/
    React.createElement("img", { src: `images/product/${name}-1280.webp`, alt: alt, width: "1280", height: "800", decoding: "async", draggable: "false" })
    ));

}

/* 펼침 --f(0 접힘 → 1 층층이 펼침)와 집중 --q(0 전체 → 1 한 층 정면)를 rAF 로 직접 쓴다 — 드래그는 곧바로 반영 */
/* 폰 극장 — 고른 화면이 카드(큐브 면)에서 떨어져 나와 화면 전체로 커진다(FLIP).
 * 화면은 원래 폭(1:1)으로 보여 글자가 그대로 읽히고, 아래로 스크롤해 화면 전체를 본다.
 * 옆으로 넘기면 다음 실제 화면, 두 번 누르면 2배 확대. 아래 썸네일 띠는 큰 화면에서 펼쳐져 나온다.
 * 닫으면 같은 길로 그 카드 자리에 돌아간다 */
function MobileTheater({ ed, card, onClose }) {
  const T = THEATERS[ed.n];
  const surf = React.useRef(null),track = React.useRef(null),closeBtn = React.useRef(null);
  const [i, setI] = React.useState(0);
  const [zoom, setZoom] = React.useState(-1);
  const closing = React.useRef(false);
  React.useEffect(() => {
    if (card) card.classList.add("is-staged");
    flipFrom(card, surf.current, false).then(() => closeBtn.current && closeBtn.current.focus({ preventScroll: true }));
    return () => {if (card) card.classList.remove("is-staged");};
  }, []);
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    if (track.current) track.current.scrollTo({ left: 0 });
    flipFrom(card, surf.current, true).then(onClose);
  };
  useStageDialog(true, surf, close);
  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const k = Math.round(el.scrollLeft / el.clientWidth);
    if (k !== i) {setI(k);setZoom(-1);}
  };
  const go = (k) => {const el = track.current;if (el) el.scrollTo({ left: k * el.clientWidth, behavior: prefersCalm() ? "auto" : "smooth" });};
  const L = T.layers[i];
  return ReactDOM.createPortal(/*#__PURE__*/
    React.createElement("div", { className: "pthm", role: "dialog", "aria-modal": "true", "aria-labelledby": "pthm-title" }, /*#__PURE__*/
    React.createElement("div", { className: "pthm__surface", ref: surf }, /*#__PURE__*/
    React.createElement("header", { className: "pthm__head" }, /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/
    React.createElement("p", { className: "pthm__eyebrow font-sans" }, T.name, " \xB7 ", String(i + 1).padStart(2, "0"), " / ", String(T.layers.length).padStart(2, "0")), /*#__PURE__*/
    React.createElement("h3", { id: "pthm-title", className: "font-ko" }, /*#__PURE__*/React.createElement("b", null, L.k), " ", L.t)
    ), /*#__PURE__*/
    React.createElement("button", { type: "button", className: "pthm__close font-sans", ref: closeBtn, onClick: close }, "\uB2EB\uAE30 \u2715")
    ), /*#__PURE__*/
    React.createElement("div", { className: "pthm__track", ref: track, onScroll: onScroll },
    T.layers.map((l, k) => /*#__PURE__*/
    React.createElement("section", { key: l.img, className: "pthm__page" + (zoom === k ? " is-zoom" : ""), "aria-label": `${l.k} — ${l.t}` }, /*#__PURE__*/
    React.createElement("div", { className: "pthm__shot", onDoubleClick: () => setZoom(zoom === k ? -1 : k) }, /*#__PURE__*/
    React.createElement(TheaterShot, { name: l.img, alt: `${T.name} ${l.k} 화면 — ${l.t}` })
    ), /*#__PURE__*/
    React.createElement("p", { className: "pthm__desc font-ko" }, l.d)
    )
    )
    ), /*#__PURE__*/
    React.createElement("footer", { className: "pthm__foot" }, /*#__PURE__*/
    React.createElement("ol", { className: "pthm__thumbs" },
    T.layers.map((l, k) => /*#__PURE__*/
    React.createElement("li", { key: l.img, style: { "--k": k } }, /*#__PURE__*/
    React.createElement("button", { type: "button", "aria-current": k === i ? "true" : undefined, onClick: () => go(k), "aria-label": `${l.k} 화면으로` }, /*#__PURE__*/
    React.createElement("img", { src: `images/product/${l.img}-m600.webp`, alt: "", loading: "lazy", decoding: "async" }), /*#__PURE__*/
    React.createElement("span", { className: "font-sans" }, l.k)
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "pthm__bar" }, /*#__PURE__*/
    React.createElement("button", { type: "button", className: "pthm__zoom font-sans", onClick: () => setZoom(zoom === i ? -1 : i), "aria-pressed": zoom === i }, zoom === i ? "원래 크기" : "2배 확대"), /*#__PURE__*/
    React.createElement("a", { className: "btn pthm__go", href: T.url, target: "_blank", rel: "noreferrer" }, T.open, " ", /*#__PURE__*/React.createElement(ExternalLink, { size: 14 }))
    ), /*#__PURE__*/
    React.createElement("p", { className: "pthm__cap font-ko" }, T.cap)
    )
    )
    ),
    document.body
  );
}

function ProductTheater(props) {
  const [mob] = React.useState(() => !!(window.matchMedia && window.matchMedia("(max-width: 760px)").matches));
  return mob ? /*#__PURE__*/React.createElement(MobileTheater, props) : /*#__PURE__*/React.createElement(DesktopTheater, props);
}

function DesktopTheater({ ed, card, onClose }) {
  const T = THEATERS[ed.n];
  const surf = React.useRef(null),stage = React.useRef(null),range = React.useRef(null),closeBtn = React.useRef(null);
  const v = React.useRef({ f: 0, q: 0 }),anim = React.useRef({});
  const [sel, setSel] = React.useState(-1);
  const busy = React.useRef(false);
  const put = (k, x) => {
    v.current[k] = x;
    if (stage.current) stage.current.style.setProperty("--" + k, x.toFixed(3));
    if (k === "f" && range.current) range.current.value = String(Math.round(x * 100));
  };
  const tween = (k, to, ms) => new Promise((done) => {
    cancelAnimationFrame(anim.current[k]);
    if (prefersCalm()) {put(k, to);done();return;}
    const a = v.current[k],t0 = performance.now();
    const step = (t) => {
      const u = Math.min(1, (t - t0) / ms),e = 1 - Math.pow(1 - u, 3);
      put(k, a + (to - a) * e);
      if (u < 1) anim.current[k] = requestAnimationFrame(step);else done();
    };
    anim.current[k] = requestAnimationFrame(step);
  });
  React.useEffect(() => {
    if (card) card.classList.add("is-staged");
    put("f", 0);put("q", 0);
    flipFrom(card, surf.current, false).then(() => {
      if (closeBtn.current) closeBtn.current.focus({ preventScroll: true });
      return tween("f", 1, 1200);
    });
    return () => {Object.values(anim.current).forEach(cancelAnimationFrame);if (card) card.classList.remove("is-staged");};
  }, []);
  const pick = async (i) => {
    if (busy.current) return;
    busy.current = true;
    if (v.current.q > 0) await tween("q", 0, 380);
    setSel(i);
    if (i >= 0) {if (v.current.f < 1) await tween("f", 1, 420);await tween("q", 1, 620);}
    busy.current = false;
  };
  const close = async () => {
    if (busy.current === "closing") return;
    busy.current = "closing";
    if (v.current.q > 0) await tween("q", 0, 260);
    await tween("f", 0, 420);
    await flipFrom(card, surf.current, true);
    onClose();
  };
  useStageDialog(true, surf, close);
  /* 직접 조작 — 무대를 옆으로 끌면 접고 편다. 끌지 않고 놓으면 그 층을 정면으로 */
  const drag = React.useRef(null);
  const down = (ev) => {
    if (ev.button > 0) return;
    drag.current = { x: ev.clientX, f: v.current.f, moved: false, w: ev.currentTarget.clientWidth };
    ev.currentTarget.setPointerCapture(ev.pointerId);
  };
  const move = (ev) => {
    const d = drag.current;
    if (!d) return;
    if (Math.abs(ev.clientX - d.x) > 6) {
      if (!d.moved) {d.moved = true;cancelAnimationFrame(anim.current.f);if (v.current.q > 0) pick(-1);}
      put("f", Math.max(0, Math.min(1, d.f + (ev.clientX - d.x) / (d.w * 0.55))));
    }
  };
  const up = (ev) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.moved) return;
    const hit = document.elementFromPoint(ev.clientX, ev.clientY);
    const layer = hit && hit.closest && hit.closest("[data-layer]");
    if (layer) {const i = +layer.getAttribute("data-layer");pick(sel === i ? -1 : i);}
  };
  const cur = sel >= 0 ? T.layers[sel] : null;
  const order = T.layers.map((l, i) => i).reverse(); /* 접혔을 때 첫 화면이 맨 위에 오도록 뒤에서부터 그린다 */
  return ReactDOM.createPortal(/*#__PURE__*/
    React.createElement("div", { className: "pth", role: "dialog", "aria-modal": "true", "aria-labelledby": "pth-title", onClick: close }, /*#__PURE__*/
    React.createElement("div", { className: "pth__surface", ref: surf, onClick: (ev) => ev.stopPropagation() }, /*#__PURE__*/
    React.createElement("div", { className: "pth__in" }, /*#__PURE__*/
    React.createElement("div", { className: "pth__stage", ref: stage, onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: () => {drag.current = null;} }, /*#__PURE__*/
    React.createElement("div", { className: "pth__stack" + (sel >= 0 ? " has-sel" : "") },
    order.map((i) => {
      const L = T.layers[i];
      return (/*#__PURE__*/
        React.createElement("div", { key: L.img, "data-layer": i, className: "pth__layer" + (i === sel ? " is-sel" : ""), style: { "--i": i } }, /*#__PURE__*/
        React.createElement(TheaterShot, { name: L.img, alt: `${T.name} ${L.k} 화면 — ${L.t}` }), /*#__PURE__*/
        React.createElement("span", { className: "pth__tag font-sans" }, /*#__PURE__*/React.createElement("b", null, String(i + 1).padStart(2, "0")), L.k)
        ));

    })
    ), /*#__PURE__*/
    React.createElement("p", { className: "pth__hint font-sans", "aria-hidden": "true" }, "\u2190 \uB04C\uC5B4\uC11C \uC811\uACE0 \uD3B4\uAE30 \xB7 \uD654\uBA74\uC744 \uB204\uB974\uBA74 \uC815\uBA74\uC73C\uB85C \u2192")
    ), /*#__PURE__*/

    React.createElement("aside", { className: "pth__side" }, /*#__PURE__*/
    React.createElement("button", { type: "button", className: "pth__close font-sans", ref: closeBtn, onClick: close }, "\uB2EB\uAE30 \u2715"), /*#__PURE__*/
    React.createElement("p", { className: "pth__eyebrow font-sans" }, "Edition ", ed.no, " \xB7 ", T.name), /*#__PURE__*/
    React.createElement("h3", { id: "pth-title", className: "font-ko" }, ed.title.split("\n")[0]),
    ed.origin === "independent" && /*#__PURE__*/React.createElement("p", { className: "pth__origin font-sans" }, "\uC9C1\uC811 \uAE30\uD68D \xB7 \uAC1C\uBC1C \xB7 \uBC30\uD3EC\uD55C \uAC1C\uC778 \uC81C\uD488 \u2014 \uD68C\uC0AC \uB3C4\uC785 \uC2DC\uC2A4\uD15C \uC544\uB2D8"), /*#__PURE__*/
    React.createElement("p", { className: "pth__desc font-ko" }, ed.desc), /*#__PURE__*/
    React.createElement("ol", { className: "pth__list" },
    T.layers.map((L, i) => /*#__PURE__*/
    React.createElement("li", { key: L.img }, /*#__PURE__*/
    React.createElement("button", { type: "button", "aria-pressed": i === sel, onClick: () => pick(sel === i ? -1 : i) }, /*#__PURE__*/
    React.createElement("b", { className: "font-serif" }, String(i + 1).padStart(2, "0")), /*#__PURE__*/
    React.createElement("span", { className: "font-ko" }, /*#__PURE__*/React.createElement("em", null, L.k), L.t)
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "pth__detail font-ko", "aria-live": "polite" },
    cur ? /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, cur.k), cur.d) : /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, T.ruleT), T.rule)
    ), /*#__PURE__*/
    React.createElement("label", { className: "pth__fold font-sans" }, "\uC811\uAE30 \u2194 \uD3BC\uCE58\uAE30", /*#__PURE__*/
    React.createElement("input", { ref: range, type: "range", min: "0", max: "100", defaultValue: "0", "aria-label": "\uD654\uBA74 \uCE35 \uD3BC\uCE58\uAE30",
      onChange: (ev) => {cancelAnimationFrame(anim.current.f);put("f", +ev.target.value / 100);} })
    ), /*#__PURE__*/
    React.createElement("div", { className: "pth__foot" }, /*#__PURE__*/
    React.createElement("a", { className: "btn", href: T.url, target: "_blank", rel: "noreferrer" }, T.open, " ", /*#__PURE__*/React.createElement(ExternalLink, { size: 15 })), /*#__PURE__*/
    React.createElement("p", { className: "pth__cap font-ko" }, T.cap)
    )
    )
    )
    )
    ),
    document.body
  );
}

/* ============================================================ THE ARTIFACTS — 직접 만든 네 가지 도구만 (V6.1: 제품 화면 중심으로 복구)
 * 건물 · 도시 장면을 쓰지 않는다. 각 제품의 실제 화면 캡처(images/product) 네 장을 넘겨 보고,
 * '실제 화면 펼쳐 보기'를 누르면 그 화면에서 제품 극장이 펼쳐진다(FLIP). 기능 설명은 작업 카드에 적힌 사실만 */
function FlagshipTool({ e, onOpen, flip, hidden }) {
  const frame = React.useRef(null);
  const M = TOOL_META[e.n],T = THEATERS[e.n];
  const [t1] = e.title.split("\n");
  const [shot, setShot] = React.useState(0);
  const open = () => onOpen(e, frame.current);
  const L = T.layers[shot];
  return (/*#__PURE__*/
    React.createElement("article", { id: "ed-" + e.n, className: "fl" + (flip ? " fl--flip" : ""), style: { "--accent-fill": e.color }, "aria-labelledby": "fl-" + e.n, hidden: hidden }, /*#__PURE__*/
    React.createElement("div", { className: "fl__stage" }, /*#__PURE__*/
    React.createElement("button", { type: "button", ref: frame, className: "fl__shot", onClick: open, "aria-haspopup": "dialog", "aria-label": `${M.name} 실제 화면 펼쳐 보기 — ${L.k}` }, /*#__PURE__*/
    React.createElement("span", { className: "fl__chrome", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("em", { className: "font-sans" }, T.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))), /*#__PURE__*/
    React.createElement(TheaterShot, { name: L.img, alt: `${M.name} — ${L.t}` })
    ), /*#__PURE__*/
    React.createElement("div", { className: "fl__thumbs", role: "group", "aria-label": `${M.name} 화면 고르기` },
    T.layers.map((x, i) => /*#__PURE__*/
    React.createElement("button", { key: x.img, type: "button", "aria-pressed": i === shot, onClick: () => setShot(i), onMouseEnter: (ev) => {if (ev.nativeEvent && ev.nativeEvent.pointerType !== "touch") setShot(i);} }, /*#__PURE__*/
    React.createElement("b", { className: "font-sans" }, pad2(i + 1)), /*#__PURE__*/React.createElement("span", { className: "font-ko" }, x.k)
    )
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "fl__cap font-ko" }, /*#__PURE__*/React.createElement("b", null, L.t), L.d)
    ), /*#__PURE__*/
    React.createElement("div", { className: "fl__txt" }, /*#__PURE__*/
    React.createElement("p", { className: "fl__badge font-sans" }, /*#__PURE__*/React.createElement("b", null, "\uC9C1\uC811 \uB9CC\uB4E4\uC5B4 \uC0AC\uC6A9"), /*#__PURE__*/React.createElement("span", null, e.status), /*#__PURE__*/React.createElement("span", null, e.no, " / 04")), /*#__PURE__*/
    React.createElement("h3", { id: "fl-" + e.n, className: "fl__name" }, /*#__PURE__*/React.createElement("small", { className: "font-ko" }, t1), /*#__PURE__*/React.createElement("span", { className: "font-serif" }, M.name)), /*#__PURE__*/
    React.createElement("p", { className: "fl__line font-ko" }, M.line), /*#__PURE__*/
    React.createElement("p", { className: "fl__badges font-ko" }, /*#__PURE__*/React.createElement("span", null, M.extra), /*#__PURE__*/React.createElement("i", { className: "cx__kind cx__kind--demo" }, "\uAC1C\uC778 \uACF5\uAC1C \uC2DC\uC5F0")),
    M.press && /*#__PURE__*/React.createElement("p", { className: "fl__press font-ko" }, M.press.map(([t, h]) => /*#__PURE__*/React.createElement("a", { key: h, href: h, target: /^https?:/.test(h) ? "_blank" : undefined, rel: "noreferrer" }, t))), /*#__PURE__*/
    React.createElement("details", { className: "fl__more font-ko" }, /*#__PURE__*/
    React.createElement("summary", null, "\uBB38\uC81C \u2192 \uC81C\uC791 \u2192 \uC0AC\uC6A9 3\uB2E8\uACC4 \uBCF4\uAE30"), /*#__PURE__*/
    React.createElement("ol", { className: "fl__story" }, /*#__PURE__*/
    React.createElement("li", null, /*#__PURE__*/React.createElement("b", null, "\uC5B4\uB5A4 \uBB38\uC81C\uAC00 \uC788\uC5C8\uB098"), M.why), /*#__PURE__*/
    React.createElement("li", null, /*#__PURE__*/React.createElement("b", null, "\uBB34\uC5C7\uC744 \uB9CC\uB4E4\uC5C8\uB098"), M.made), /*#__PURE__*/
    React.createElement("li", null, /*#__PURE__*/React.createElement("b", null, "\uC5B4\uB5BB\uAC8C \uC4F0\uB098"), M.use)
    ), /*#__PURE__*/
    React.createElement("p", { className: "fl__link" }, /*#__PURE__*/React.createElement("span", null, "\uC774\uC5B4\uC9C0\uB294 \uC5ED\uB7C9"), M.link), /*#__PURE__*/
    React.createElement("p", { className: "fl__point" }, /*#__PURE__*/React.createElement("b", null, T.ruleT), T.rule)
    ), /*#__PURE__*/
    React.createElement("div", { className: "fl__acts" }, /*#__PURE__*/
    React.createElement("button", { type: "button", className: "btn fl__open", "aria-haspopup": "dialog", onClick: open }, "\uC2E4\uC81C \uD654\uBA74 \uD3BC\uCCD0 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(Layers, { size: 16 })), /*#__PURE__*/
    React.createElement("a", { href: e.url, target: "_blank", rel: "noreferrer", className: "btn btn--ghost" }, e.cta, " ", /*#__PURE__*/React.createElement(ExternalLink, { size: 15 }))
    ), /*#__PURE__*/
    React.createElement("p", { className: "fl__capnote font-ko" }, T.cap)
    )
    ));

}

function ArtifactsSection() {
  const ref = useReveal();
  const [staged, setStaged] = React.useState(null); /* { e, card } */
  const onOpen = (e, card) => setStaged({ e, card });
  const onClose = () => setStaged(null);
  const [sel, setSel] = useHashPick(TOOLS.map((e) => ["ed-" + e.n, "fl-" + e.n]));
  const stage = React.useRef(null);
  const pick = (i) => {setSel(i);requestAnimationFrame(() => bringIn(stage.current));};
  return (/*#__PURE__*/
    React.createElement("section", { id: "artifacts", ref: ref, className: "arts", "aria-labelledby": "arts-title" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement(SectionHead, { no: "05 \uC9C1\uC811 \uB9CC\uB4E0 \uB3C4\uAD6C", ko: "\uD544\uC694\uD55C \uB3C4\uAD6C\uB294 \uC9C1\uC811 \uB9CC\uB4E4\uACE0, \uC2E4\uC81C\uB85C \uC0AC\uC6A9\uD569\uB2C8\uB2E4", en: "Selected Works \xB7 Four Independent Products" }), /*#__PURE__*/
    React.createElement("div", { id: "tools", className: "arts__intro reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "arts__lead font-ko", id: "arts-title" }, "\uD63C\uC790 \uB05D\uAE4C\uC9C0 \uB9CC\uB4E4\uC5B4 \uBC30\uD3EC\uD55C ", /*#__PURE__*/React.createElement("b", null, "\uAC1C\uC778 \uC81C\uD488"), " 4\uC885 \u2014 \uD68C\uC0AC \uC2DC\uC2A4\uD15C\uC774 \uC544\uB2D9\uB2C8\uB2E4."), /*#__PURE__*/
    React.createElement("p", { className: "wk__hint font-sans", "aria-hidden": "true" }, "\uCE74\uB4DC\uB97C \uACE0\uB974\uBA74 \uC544\uB798\uC5D0 \uD3BC\uCCD0\uC9D1\uB2C8\uB2E4")
    ), /*#__PURE__*/
    React.createElement("ol", { className: "wk wk--4 reveal", "aria-label": "\uC9C1\uC811 \uB9CC\uB4E0 \uB3C4\uAD6C 4\uC885" },
    TOOLS.map((e, i) => {
      const M = TOOL_META[e.n];
      return (/*#__PURE__*/
        React.createElement("li", { key: e.n, className: "wk__c wk__c--shot", style: { "--i": i } }, /*#__PURE__*/
        React.createElement("button", { type: "button", className: "wk__b", "aria-pressed": sel === i, "aria-controls": "ed-" + e.n, onClick: () => pick(i) }, /*#__PURE__*/
        React.createElement("span", { className: "wk__shot", "aria-hidden": "true" }, /*#__PURE__*/React.createElement(TheaterShot, { name: THEATERS[e.n].layers[0].img, alt: "" })), /*#__PURE__*/
        React.createElement("span", { className: "wk__no font-serif", "aria-hidden": "true" }, e.no), /*#__PURE__*/
        React.createElement("span", { className: "wk__k font-ko" }, e.title.split("\n")[0]), /*#__PURE__*/
        React.createElement("span", { className: "wk__t" }, /*#__PURE__*/React.createElement("strong", { className: "font-ko" }, M.name)), /*#__PURE__*/
        React.createElement("span", { className: "wk__l font-ko" }, M.line), /*#__PURE__*/
        React.createElement("span", { className: "wk__fig font-ko" }, "\uADF8\uB9BC ", e.no, " \u2014 ", M.extra)
        )
        ));

    })
    ), /*#__PURE__*/
    React.createElement("div", { className: "wk__stage", ref: stage },
    TOOLS.map((e, i) => /*#__PURE__*/React.createElement(FlagshipTool, { key: e.n, e: e, hidden: sel !== i, onOpen: onOpen }))
    )
    ),
    staged && /*#__PURE__*/React.createElement(ProductTheater, { ed: staged.e, card: staged.card, onClose: onClose })
    ));

}

/* ============================================================ POLICY — 현장의 문제를 제도의 언어로
 * 같은 문제 해결 방식의 연장. 참석 · 제안 · 역할 · 수강을 섞지 않고 따로 적는다 — 제안은 채택이 아니고, 참석은 결정이 아니다.
 * 특정 정당 · 진영의 홍보가 아니라, 정책 논의에 참여한 기록이다. 날짜 · 기관 · 역할은 이력(TRAJECTORY)과 같은 원문 */
const POLICY = [
{ k: "propose", ko: "무대에 올라, 해법을 내놓았다", en: "Propose", items: [
  { t: "국민통합위원회 2026 국민 대토론회 — ‘청년 초과세수 미래배당펀드’ 정책 제안 발표", d: "2026. 9. 29 · aT센터 · 자산 분야 트랙",
    what: "청년 미래배당펀드팀의 일원으로 제안서와 발표자료를 만들고 본무대에 섰다. 한 번 쓰고 사라지는 초과세수를 청년 세대가 함께 불려 가는 자산으로 바꾸는 구조였다. 자산분과 참여 팀 가운데 1위.", kind: "팀 제안 · 발표 · 1위", href: "gallery.html#national-debate" },
  { t: "2026 민주청년지도자 양성과정 정책발표회 — 〈동네문화 UP〉 정책 제안 발표", d: "2026. 12. 6 · 국회의원회관", what: "새 땅을 사는 대신 낡은 동주민센터를 위로 올려, 걸어서 닿는 동네에 밤과 주말에도 불이 켜지는 문화거점을 두자고 연단에서 제안했다.", kind: "정책 제안 발표", href: "gallery.html#dyl-1206" }]
},
{ k: "deliberate", ko: "현장의 목소리를 듣고 전했다", en: "Deliberate", items: [
  { t: "재정경제부 제1차관 청년 현장방문 및 간담회", d: "2026. 10. 27 · SVC Seoul", what: "주거 · 일자리 · 서민금융을 두고 청년들이 꺼낸 현장의 말을 가까이에서 들었다.", kind: "참석", href: "gallery.html#moef-youth" },
  { t: "성평등가족부 청년세대 성별균형 공개형 공론장 〈모두의 성평등〉", d: "2026. 10. 25 · 연세대", what: "청년 세대의 눈으로 정책 토론의 한자리를 채웠다.", kind: "공론장 참여", href: "gallery.html#gender-forum" },
  { t: "청와대 대통령 주관 2026 청년의날 기념행사", d: "2026", what: "청년 대표로 초청받아 그 자리에 섰다.", kind: "초청 참석", href: "gallery.html#youth-day" },
  { t: "행정안전부 · 보건복지부 〈제4회 모두의 토론회 — 사회적 고립 예방〉", d: "2026. 11. 26 · 킨텍스 · 2026 대한민국 정부혁신 박람회", what: "고립이 위기가 되기 전에 무엇을 해야 하는지, 시민 토론의 한자리에서 함께 따져 보았다.", kind: "토론회 참여", href: "career.html#cv-mois-forum" },
  { t: "성평등가족부 〈제4차 성평등 언박싱 토크〉", d: "2026. 11. 25 · 서울시립대", what: "장관과 청년이 마주 앉은 자리에서 청년 세대의 시각을 보탰다.", kind: "토크 참여", href: "career.html#cv-gender-unboxing" }]
},
{ k: "participate", ko: "운영의 한 자리를 맡았다", en: "Participate", items: [
  { t: "민선 9기 서울시장 공약평가단", d: "2026", what: "시민의 자리에서 서울시장의 공약을 한 줄씩 짚어 보았다.", kind: "평가단 활동", href: "#tl-seoul-pledge" },
  { t: "서초청년네트워크 9기 운영위원회 부위원장", d: "2026", what: "서초구 청년 정책 거버넌스에서 분과의 의제를 세우고 위원회 운영을 맡고 있다.", kind: "위원 · 부위원장", href: "#tl-seocho" },
  { t: "국토교통부 제5기 2030 청년자문위원", d: "제5기", what: "청년의 시각으로 국토 · 주거 정책 자문의 한 자리를 맡았다.", kind: "자문위원" },
  { t: "서초구 가치디자인단 · 국민권익위원회 청년정책 패널 · 국무조정실 온라인 청년참여단", d: "2026", what: "구정의 현장과 청년 정책 과제에 의견을 모으고 제안을 보탰다.", kind: "위촉 · 패널 · 참여단", href: "#tl-acrc-panel" }]
},
{ k: "learn", ko: "배움의 자리를 지켰다", en: "Learn", items: [
  { t: "2026 민주청년지도자 양성과정 7기 수료", d: "2026. 10. 24 – 12. 13 · 민주연구원", what: "정책과 리더십을 처음부터 다시 배우고, 정책발표회 연단에 선 뒤 수료증을 받았다.", kind: "7기 수료", href: "gallery.html#dyl-1213" }]
}];

function PolLink({ href, children }) {
  return href ? /*#__PURE__*/React.createElement("a", { href: href, className: "pol__item" }, children) : /*#__PURE__*/React.createElement("div", { className: "pol__item" }, children);
}
function PolicySection() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "policy", ref: ref, className: "pol", "aria-labelledby": "pol-title" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement("header", { className: "pol__head reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "sh__no font-ko" }, "\uACF5\uACF5 \xB7 \uC815\uCC45 \uD2B8\uB799"), /*#__PURE__*/
    React.createElement("h2", { id: "pol-title", className: "pol__t font-ko" }, "\uD604\uC7A5\uC5D0\uC11C \uBCF8 \uBB38\uC81C\uB97C", /*#__PURE__*/React.createElement("br", null), "\uC81C\uB3C4\uC758 \uC5B8\uC5B4\uB85C \uC62E\uACA8 \uC801\uC5C8\uB2E4"), /*#__PURE__*/
    React.createElement("p", { className: "pol__lead font-ko" }, "\uBC95\uB960\uACFC \uBD80\uB3D9\uC0B0\uC758 \uD604\uC7A5\uC5D0\uC11C \uB9C8\uC8FC\uD55C \uBB38\uC81C\uB294 \uB05D\uB0B4 \uC81C\uB3C4\uC640 \uC774\uD574\uAD00\uACC4\uC758 \uBB38\uC81C\uB85C \uC774\uC5B4\uC84C\uB2E4. \uADF8\uB798\uC11C \uCF54\uB4DC\uB97C \uC4F0\uB294 \uB370\uC11C \uBA48\uCD94\uC9C0 \uC54A\uACE0, \uC815\uCC45\uC774 \uB17C\uC758\uB418\uB294 \uC790\uB9AC\uB85C \uB098\uC544\uAC00 \uB4E3\uACE0, \uC81C\uC548\uD558\uACE0, \uC6B4\uC601\uC758 \uD55C \uCD95\uC744 \uB9E1\uC558\uB2E4."
    ), /*#__PURE__*/
    React.createElement("figure", { className: "pol__photo" }, /*#__PURE__*/
    React.createElement("a", { href: "gallery.html#dyl-1206" }, /*#__PURE__*/React.createElement("img", { src: "images/dyl-1206-podium-600.jpg", srcSet: "images/dyl-1206-podium-600.jpg 600w, images/dyl-1206-podium.jpg 1000w", sizes: "(max-width: 960px) 92vw, 460px", alt: "\uAE40\uC720\uBE48 \u2014 \uAD6D\uD68C\uC758\uC6D0\uD68C\uAD00 \uC815\uCC45\uBC1C\uD45C\uD68C \uC5F0\uB2E8\uC5D0\uC11C \uC815\uCC45 \uC81C\uC548\uC744 \uBC1C\uD45C\uD558\uB294 \uBAA8\uC2B5", width: "1000", height: "1250", loading: "lazy", decoding: "async" })), /*#__PURE__*/
    React.createElement("figcaption", { className: "font-ko" }, "\uC815\uCC45 \uC81C\uC548 \uBC1C\uD45C \xB7 \uAD6D\uD68C\uC758\uC6D0\uD68C\uAD00 \xB7 2026. 12. 6")
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "pol__grid" },
    POLICY.map((g) => /*#__PURE__*/
    React.createElement("div", { key: g.k, className: "pol__col pol__col--" + g.k + " reveal" }, /*#__PURE__*/
    React.createElement("h3", { className: "pol__h" }, /*#__PURE__*/React.createElement("b", { className: "pol__n font-serif", "aria-hidden": "true" }, pad2(POLICY.indexOf(g) + 1)), /*#__PURE__*/React.createElement("span", { className: "font-ko" }, g.ko)), /*#__PURE__*/
    React.createElement("ul", null,
    g.items.map((it) => /*#__PURE__*/
    React.createElement("li", { key: it.t }, /*#__PURE__*/
    React.createElement(PolLink, { href: it.href }, /*#__PURE__*/
    React.createElement("span", { className: "pol__kind font-ko" }, it.kind), /*#__PURE__*/
    React.createElement("strong", { className: "font-ko" }, it.t), /*#__PURE__*/
    React.createElement("span", { className: "pol__d font-sans" }, it.d), /*#__PURE__*/
    React.createElement("span", { className: "pol__what font-ko" }, it.what),
    it.href && /*#__PURE__*/React.createElement("span", { className: "pol__go font-sans" }, "\uADFC\uAC70 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 13 }))
    )
    )
    )
    )
    )
    )
    )
    )
    ));

}

/* 성장 경로 — 연대순 목록 위에, 다루는 문제의 복잡도로 본 다섯 단계. 마지막 단계는 '지향'으로 따로 표시 */
const GROWTH = [
{ ko: "기술을 배웠다", en: "Learn", ev: "삼성청년SW·AI아카데미(SSAFY) 13기 이수(2025) · 서울대 AIED 4기 수료 · KREMA 상담 RAG 실습 · 건국대 스마트건설기술교육 · 서울 핀테크 아카데미 14기 수료 · 명지대 AI 데이터 매니지먼트 전 과정 수료(그랜드마스터)", href: "#tl-ssafy" },
{ ko: "조직의 문제를 풀었다", en: "Solve", ev: "법무법인 — 법률 AX 3종 공식 도입 · 반복 업무 자동화 · 실무 데이터 구조화", href: "#ax-desk" },
{ ko: "제품으로 넓혀 갔다", en: "Build", ev: "집캐치 · 법조시장 한눈에 · Atelier AX · 국정 상황판 — 직접 기획 · 개발 · 배포", href: "#tools" },
{ ko: "정책의 현장에 섰다", en: "Engage", ev: "국민 대토론회 정책 제안 발표 · 서초청년네트워크 부위원장 · 정책 간담회 · 공론장", href: "#policy" },
{ ko: "더 무거운 결정을 향해", en: "Direction", ev: "기술 구현 · 법률 · 부동산의 산업 이해 · 제도에 대한 이해를 함께 갖추고, 결과에 책임지는 결정을 다루는 자리 — 앞으로의 방향입니다.", href: "#composite", aim: true }];

function GrowthPath() {
  return (/*#__PURE__*/
    React.createElement(React.Fragment, null, /*#__PURE__*/
    React.createElement("ol", { className: "grow reveal" },
    GROWTH.map((g, i) => /*#__PURE__*/
    React.createElement("li", { key: g.en, className: g.aim ? "grow__aim" : "", "data-tlx": "step", style: { "--i": i } }, /*#__PURE__*/
    React.createElement("a", { href: g.href }, /*#__PURE__*/
    React.createElement("b", { className: "font-serif" }, pad2(i + 1)), /*#__PURE__*/
    React.createElement("h3", null, /*#__PURE__*/React.createElement("span", { className: "font-ko" }, g.ko)), /*#__PURE__*/
    React.createElement("p", { className: "font-ko" }, g.ev),
    g.aim && /*#__PURE__*/React.createElement("span", { className: "grow__tag font-ko" }, "\uC9C0\uD5A5 \xB7 \uC9C4\uD589 \uC911")
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "grow-axis font-ko", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("span", null, "\uBC30\uC6B0\uB294 \uB2E8\uACC4"), /*#__PURE__*/React.createElement("span", null, "\uB2E4\uB8E8\uB294 \uBB38\uC81C\uC758 \uD06C\uAE30 \u2192"))
    ));

}

/* ============================================================ RESEARCH ARCHIVE — 그 밖의 작업(조용한 목록)
 * 학습용 시뮬레이터 · 개인 실험 · 제안서 · 생성형 AI 콘텐츠. 네 가지 도구와 겨루지 않도록 카드가 아닌 색인으로 */
/* 그 밖의 작업 — 무엇인지 첫눈에: 실제 화면 한 장(images/archive · scripts/build-archive-shots.mjs) + 종류 한 줄 + 분류 필터.
 * 종류 · 분류는 EDITIONS 의 desc · tags 를 짧게 줄인 말 — 새 사실 없음 */
const ARCHIVE_KIND = {
  "10": ["3D 학습 시뮬레이터", "learn"], "14": ["피부 진단 · 성분 처방 웹", "svc"], "11": ["말씀 · 인문학 서재 앱(PWA)", "svc"],
  "13": ["살림 기록 서비스(PWA)", "svc"], "15": ["기능 제안서(PRD)", "learn"], "05": ["청약 데이터 대시보드", "learn"],
  "01": ["AI 카드뉴스 · 영상", "film"], "02": ["AI 브랜드 필름", "film"], "03": ["AI 캠페인 필름", "film"], "04": ["AI 프로모션 영상", "film"]
};
const ARCHIVE_SHOT = { "10": 1, "14": 1, "11": 1, "13": 1, "15": 1, "01": 1, "02": 1, "03": 1, "04": 1 };
const ARCHIVE_FILTER = [["all", "전체"], ["svc", "생활 서비스"], ["learn", "학습 · 제안 · 데이터"], ["film", "AI 영상"]];
function ArchiveCard({ e, onPlay, i }) {
  const [open, setOpen] = React.useState(false);
  const [t1, t2] = e.title.split("\n");
  const K = ARCHIVE_KIND[e.n] || ["", "learn"];
  const go = e.video ? { as: "button", props: { type: "button", onClick: () => onPlay(e) } } :
  e.url ? { as: "a", props: { href: e.url, target: "_blank", rel: "noreferrer" } } : null;
  const Go = go ? go.as : "span";
  return (/*#__PURE__*/
    React.createElement("li", { className: "rc", style: { "--i": i } }, /*#__PURE__*/
    React.createElement("article", { id: "ed-" + e.n, className: "rc__card" + (open ? " is-open" : "") }, /*#__PURE__*/
    React.createElement(Go, _extends({ className: "rc__shot", "aria-hidden": "true", tabIndex: -1 }, go ? go.props : {}),
    ARCHIVE_SHOT[e.n] ? /*#__PURE__*/
    React.createElement("picture", null, /*#__PURE__*/
    React.createElement("source", { type: "image/avif", srcSet: `images/archive/${e.n}-640.avif` }), /*#__PURE__*/
    React.createElement("img", { src: `images/archive/${e.n}-640.webp`, alt: "", width: "640", height: "400", loading: "lazy", decoding: "async" })
    ) : /*#__PURE__*/
    React.createElement("span", { className: "rc__ph font-serif" }, e.no),
    e.video && /*#__PURE__*/React.createElement("i", { className: "rc__play" }, /*#__PURE__*/React.createElement(PlayCircle, { size: 22 }))
    ), /*#__PURE__*/
    React.createElement("p", { className: "rc__k font-ko" }, /*#__PURE__*/React.createElement("b", { className: "font-serif" }, e.no), K[0]), /*#__PURE__*/
    React.createElement("h3", { className: "rc__t font-ko" }, t1, t2 && /*#__PURE__*/React.createElement("small", null, t2)), /*#__PURE__*/
    React.createElement("p", { className: "rc__st font-sans" }, e.status),
    open && /*#__PURE__*/
    React.createElement("div", { className: "rc__more font-ko", id: "rc-d-" + e.n }, /*#__PURE__*/
    React.createElement("p", null, e.desc),
    e.point && /*#__PURE__*/React.createElement("p", { className: "ra__point" }, /*#__PURE__*/React.createElement("b", null, "\uC124\uACC4 \uD3EC\uC778\uD2B8"), e.point)
    ), /*#__PURE__*/

    React.createElement("div", { className: "rc__act" },
    e.video ? /*#__PURE__*/React.createElement("button", { type: "button", className: "ra__go font-sans", onClick: () => onPlay(e) }, e.cta, " ", /*#__PURE__*/React.createElement(PlayCircle, { size: 14 })) :
    e.url ? /*#__PURE__*/React.createElement("a", { className: "ra__go font-sans", href: e.url, target: "_blank", rel: "noreferrer" }, e.cta, " ", /*#__PURE__*/React.createElement(ExternalLink, { size: 14 })) : /*#__PURE__*/
    React.createElement("span", { className: "ra__go ra__go--off font-sans" }, e.cta), /*#__PURE__*/
    React.createElement("button", { type: "button", className: "rc__tog font-sans", "aria-expanded": open, "aria-controls": "rc-d-" + e.n, onClick: () => setOpen(!open) }, open ? "접기" : "자세히")
    )
    )
    ));

}
function ResearchArchive() {
  const [playing, setPlaying] = React.useState(null);
  const [f, setF] = React.useState("all");
  /* V22 — 부가 작업(바이브코딩)은 접어 두고 분류만 보인다. 분류를 누르면 그 목록이 펼쳐진다 */
  const [open, setOpen] = React.useState(false);
  const panel = React.useRef(null);
  const pick = (k) => {setF(k);setOpen(true);requestAnimationFrame(() => panel.current && panel.current.scrollIntoView({ behavior: "smooth", block: "nearest" }));};
  React.useEffect(() => {
    /* #ed-NN 으로 들어오면 펼치고 전체로 되돌려 그 카드를 보이게 */
    const go = () => {const h = location.hash.slice(1);if (/^ed-\d+$/.test(h) && ARCHIVE.some((e) => "ed-" + e.n === h)) {setF("all");setOpen(true);setTimeout(() => {const el = document.getElementById(h);if (el) el.scrollIntoView({ block: "center" });}, 60);}};
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
  const count = (k) => k === "all" ? ARCHIVE.length : ARCHIVE.filter((e) => (ARCHIVE_KIND[e.n] || [])[1] === k).length;
  const vframe = React.useRef(null);
  useStageDialog(!!playing, vframe, () => setPlaying(null));
  return (/*#__PURE__*/
    React.createElement("section", { id: "research", className: "ra", "aria-labelledby": "ra-title" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap" }, /*#__PURE__*/
    React.createElement("header", { className: "ra__head" }, /*#__PURE__*/
    React.createElement("p", { className: "ra__k font-ko" }, "\uC5F0\uAD6C \xB7 \uC2E4\uD5D8 \uAE30\uB85D"), /*#__PURE__*/
    React.createElement("h2", { id: "ra-title", className: "font-ko" }, "\uADF8 \uBC16\uC758 \uBC14\uC774\uBE0C\uCF54\uB529 \uC791\uC5C5 ", /*#__PURE__*/React.createElement("em", { className: "font-serif" }, ARCHIVE.length)), /*#__PURE__*/
    React.createElement("p", { className: "ra__sub font-ko" }, "AI\uC640 \uD568\uAED8 \uC9C1\uC811 \uB9CC\uB4E0 \uBD80\uAC00 \uC791\uC5C5\uC785\uB2C8\uB2E4. \uBD84\uB958\uB97C \uB204\uB974\uBA74 \uBAA9\uB85D\uC774 \uC5F4\uB9BD\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("ol", { className: "ra__cats font-ko", "aria-label": "\uC791\uC5C5 \uBD84\uB958 \u2014 \uB20C\uB7EC\uC11C \uBAA9\uB85D \uBCF4\uAE30" },
    ARCHIVE_FILTER.filter(([k]) => k !== "all").map(([k, t]) => /*#__PURE__*/
    React.createElement("li", { key: k }, /*#__PURE__*/
    React.createElement("button", { type: "button", "aria-expanded": open && f === k, "aria-controls": "ra-panel", onClick: () => open && f === k ? setOpen(false) : pick(k) }, /*#__PURE__*/
    React.createElement("b", null, t), /*#__PURE__*/React.createElement("span", { className: "font-sans" }, count(k)), /*#__PURE__*/
    React.createElement("small", null, ARCHIVE.filter((e) => (ARCHIVE_KIND[e.n] || [])[1] === k).map((e) => (ARCHIVE_KIND[e.n] || [])[0]).join(" · ")), /*#__PURE__*/
    React.createElement("i", { "aria-hidden": "true" }, open && f === k ? "−" : "+")
    )
    )
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "ra__all" }, /*#__PURE__*/React.createElement("button", { type: "button", className: "font-ko", "aria-expanded": open, "aria-controls": "ra-panel", onClick: () => open ? setOpen(false) : pick("all") }, open ? "목록 접기 −" : "전체 " + ARCHIVE.length + "건 목록 펼치기 +")), /*#__PURE__*/
    React.createElement("div", { id: "ra-panel", ref: panel, className: "ra__panel", hidden: !open }, /*#__PURE__*/
    React.createElement("div", { className: "rc__filter font-ko", role: "group", "aria-label": "\uC791\uC5C5 \uBD84\uB958" },
    ARCHIVE_FILTER.map(([k, t]) => /*#__PURE__*/
    React.createElement("button", { key: k, type: "button", "aria-pressed": f === k, onClick: () => setF(k) },
    t, /*#__PURE__*/React.createElement("small", { className: "font-sans" }, count(k))
    )
    )
    ), /*#__PURE__*/
    React.createElement("ol", { className: "rc__grid", key: f },
    ARCHIVE.filter((e) => f === "all" || (ARCHIVE_KIND[e.n] || [])[1] === f).map((e, i) => /*#__PURE__*/React.createElement(ArchiveCard, { key: e.n, e: e, i: i, onPlay: setPlaying }))
    )
    )
    ),
    playing && ReactDOM.createPortal(/*#__PURE__*/
      React.createElement("div", { className: "vlightbox", onClick: () => setPlaying(null), role: "dialog", "aria-modal": "true", "aria-label": playing.title.replace("\n", " · ") }, /*#__PURE__*/
      React.createElement("div", { className: "vlightbox__frame", ref: vframe, onClick: (ev) => ev.stopPropagation() }, /*#__PURE__*/
      React.createElement("button", { type: "button", className: "vlightbox__close", onClick: () => setPlaying(null), "aria-label": "\uB2EB\uAE30" }, "\u2715"), /*#__PURE__*/
      React.createElement("div", { className: "vlightbox__meta" }, /*#__PURE__*/
      React.createElement("span", { className: "font-sans" }, "Archive ", playing.no), /*#__PURE__*/
      React.createElement("h4", { className: "font-ko" }, playing.title.replace("\n", " · "))
      ), /*#__PURE__*/
      React.createElement("video", { className: "vlightbox__video", src: playing.video, controls: true, autoPlay: true, playsInline: true, preload: "metadata", controlsList: "nodownload" }, "\uBE0C\uB77C\uC6B0\uC800\uAC00 \uC601\uC0C1 \uC7AC\uC0DD\uC744 \uC9C0\uC6D0\uD558\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."

      ),
      playing.url ? /*#__PURE__*/React.createElement("a", { className: "vlightbox__fallback font-sans", href: playing.url, target: "_blank", rel: "noreferrer" }, "\uC601\uC0C1\uC774 \uBCF4\uC774\uC9C0 \uC54A\uC73C\uBA74 \uC6D0\uBCF8 \uB9C1\uD06C\uB85C \uBCF4\uAE30 \u2192") : null
      )
      ),
      document.body)
    ));

}

/* ============================================================ LECTURES */
/* 강의 의뢰는 챗봇 신청서(chatbot.js · data-lecture-consult)로 연다. 스크립트가 없을 때만 개인 메일로 열린다 */
const LECTURE_MAILTO = "mailto:yubin120866@gmail.com?subject=";
function Lectures() {
  const ref = useReveal();
  const [lsel, setLsel] = useHashPick(LECTURE_TRACKS.map((tr) => ["lt-" + tr.key].concat(LECTURES.filter((l) => l.track === tr.key).map((l) => l.id))));
  const lstage = React.useRef(null);
  const lpick = (i) => {setLsel(i);requestAnimationFrame(() => bringIn(lstage.current));};
  return (/*#__PURE__*/
    React.createElement("section", { id: "lectures", ref: ref, className: "side-practice", style: { position: "relative", padding: "clamp(80px,12vw,150px) 0" } }, /*#__PURE__*/
    React.createElement("div", { className: "speckle", style: { opacity: .22 } }), /*#__PURE__*/
    React.createElement("div", { className: "wrap", style: { position: "relative", zIndex: 1 } }, /*#__PURE__*/
    React.createElement(SectionHead, { no: "\uAC15\uC758 \xB7 \uC18C\uD1B5", ko: "\uAE30\uC220\uC744 \uC774\uD574\uD558\uB294 \uAC83\uC5D0\uC11C, \uC774\uD574\uC2DC\uD0A4\uB294 \uAC83\uC73C\uB85C", en: "AI Education & Knowledge Translation",
      lead: "\uC4F8\uBAA8 \uC788\uB294 \uC2DC\uC2A4\uD15C\uC740 \uC4F0\uB294 \uC0AC\uB78C\uC774 \uC774\uD574\uD574\uC57C \uC790\uB9AC \uC7A1\uC2B5\uB2C8\uB2E4. \uC2E4\uBB34\uC5D0\uC11C \uB9CC\uB4E0 \uAC83\uC744 \uAC00\uB974\uCE60 \uC218 \uC788\uB294 \uB2E8\uC704\uB85C \uC62E\uAE34 \uC81C\uC548 \uCEE4\uB9AC\uD058\uB7FC\uC785\uB2C8\uB2E4." }), /*#__PURE__*/

    React.createElement("p", { className: "lec-pre font-ko reveal" }, /*#__PURE__*/React.createElement("span", { className: "side-note__badge font-ko" }, "\uC900\uBE44 \uC911"), /*#__PURE__*/
    React.createElement("span", null, "\uC2E4\uBB34\uC5D0\uC11C \uB9CC\uB4E0 \uAC83\uC744 \uC62E\uAE34 ", /*#__PURE__*/React.createElement("strong", null, "\uC81C\uC548 \uCEE4\uB9AC\uD058\uB7FC"), "\uC785\uB2C8\uB2E4 \u2014 \uC544\uC9C1 \uCD9C\uAC15 \uC774\uB825\uC740 \uC5C6\uACE0, \uCCAB \uAC15\uC758\uAC00 \uC5F4\uB9AC\uBA74 \uC5F0\uB3C4\uC640 \uD568\uAED8 \uC801\uACA0\uC2B5\uB2C8\uB2E4.")), /*#__PURE__*/
    React.createElement("ol", { className: "wk wk--3 reveal", "aria-label": "\uAC15\uC758 \uD2B8\uB799 3\uAC1C" },
    LECTURE_TRACKS.map((tr, i) => {
      const L = LECTURES.filter((l) => l.track === tr.key);
      return (/*#__PURE__*/
        React.createElement("li", { key: tr.key, className: "wk__c", style: { "--i": i } }, /*#__PURE__*/
        React.createElement("button", { type: "button", className: "wk__b", "aria-pressed": lsel === i, "aria-controls": "lt-" + tr.key, onClick: () => lpick(i) }, /*#__PURE__*/
        React.createElement("span", { className: "wk__no font-serif", "aria-hidden": "true" }, String.fromCharCode(65 + i)), /*#__PURE__*/
        React.createElement("span", { className: "wk__k font-sans" }, tr.label.split(" — ")[1] || tr.label), /*#__PURE__*/
        React.createElement("span", { className: "wk__t" }, /*#__PURE__*/React.createElement("strong", { className: "font-ko" }, tr.ko)), /*#__PURE__*/
        React.createElement("span", { className: "wk__l font-ko" }, L.map((l) => l.title.split(" — ")[0]).join(" · ")), /*#__PURE__*/
        React.createElement("span", { className: "wk__fig font-sans" }, "\uACFC\uC815 ", L.length, "\uAC1C")
        )
        ));

    })
    ), /*#__PURE__*/
    React.createElement("div", { className: "wk__stage", ref: lstage },
    LECTURE_TRACKS.map((tr, k) => /*#__PURE__*/
    React.createElement("div", { key: tr.key, id: "lt-" + tr.key, className: "lec-track", hidden: lsel !== k }, /*#__PURE__*/
    React.createElement("p", { className: "lec-track__desc font-ko" }, tr.desc), /*#__PURE__*/
    React.createElement("div", { className: "lec-grid" },
    LECTURES.filter((l) => l.track === tr.key).map((l, i) => /*#__PURE__*/
    React.createElement("article", { key: l.id, id: l.id, className: "lec-card", style: { "--accent-fill": l.color, "--i": i } }, /*#__PURE__*/
    React.createElement("div", { className: "lec-card__head" }, /*#__PURE__*/
    React.createElement("span", { className: "lec-card__n font-cond" }, l.n), /*#__PURE__*/
    React.createElement("span", { className: "lec-card__icon", style: { background: l.color } }, /*#__PURE__*/React.createElement(l.Icon, { size: 20 }))
    ), /*#__PURE__*/
    React.createElement("h3", { className: "font-ko" }, l.title), /*#__PURE__*/
    React.createElement("p", { className: "lec-card__lead font-ko" }, l.lead), /*#__PURE__*/
    React.createElement("dl", { className: "lec-card__meta font-ko" }, /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\uB300\uC0C1"), /*#__PURE__*/React.createElement("dd", null, l.who)), /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, "\uAD6C\uC131"), /*#__PURE__*/React.createElement("dd", null, l.hours))
    ), /*#__PURE__*/
    React.createElement("details", { className: "lec-card__more font-ko" }, /*#__PURE__*/
    React.createElement("summary", null, "\uBAA8\uB4C8 ", l.modules.length, "\uAC1C \xB7 \uADFC\uAC70"), /*#__PURE__*/
    React.createElement("ul", { className: "lec-card__mods font-ko" },
    l.modules.map((m) => /*#__PURE__*/React.createElement("li", { key: m }, m))
    ), /*#__PURE__*/
    React.createElement("p", { className: "lec-card__basis font-ko" }, /*#__PURE__*/React.createElement(GraduationCap, { size: 14 }), " ", l.basis)
    ), /*#__PURE__*/
    React.createElement("div", { className: "lec-card__links" }, /*#__PURE__*/
    React.createElement("a", { href: l.proof.href, className: "lec-card__proof font-sans" },
    l.proof.label, " ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 14 })
    ), /*#__PURE__*/
    React.createElement("a", { href: "lecture.html#" + l.id, className: "lec-card__proof font-sans" }, "\uACFC\uC815 \uC0C1\uC138 ", /*#__PURE__*/
    React.createElement(ArrowUpRight, { size: 14 })
    )
    ), /*#__PURE__*/
    React.createElement("a", { href: LECTURE_MAILTO + encodeURIComponent("[강의 의뢰] " + l.n + " " + l.title.split(" — ")[0]),
      className: "lec-card__ask font-sans", "data-lecture-consult": l.id }, "\uC774 \uACFC\uC815 \uC758\uB8B0\uD558\uAE30 ", /*#__PURE__*/React.createElement("span", { "aria-hidden": "true" }, "\u2192"))
    )
    )
    )
    )
    )
    ), /*#__PURE__*/

    React.createElement("div", { className: "lec-basis reveal" }, /*#__PURE__*/
    React.createElement("div", { className: "menu-rule", style: { marginBottom: 22 } }, /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/
    React.createElement("p", { className: "eyebrow", style: { color: "var(--ink-soft)", marginBottom: 22 } }, "\uBB34\uC5C7\uC744 \uADFC\uAC70\uB85C \uAC00\uB974\uCE58\uB294\uAC00"), /*#__PURE__*/
    React.createElement("div", { className: "lec-basis__grid" },
    LECTURE_BASIS.map(([t, d]) => /*#__PURE__*/
    React.createElement("div", { key: t, className: "lec-basis__item" }, /*#__PURE__*/
    React.createElement("strong", { className: "font-ko" }, t), /*#__PURE__*/
    React.createElement("span", { className: "font-ko" }, d)
    )
    )
    ), /*#__PURE__*/
    React.createElement("div", { style: { marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" } }, /*#__PURE__*/
    React.createElement("a", { href: LECTURE_MAILTO + encodeURIComponent("[강의 의뢰]"), className: "btn", "data-lecture-consult": "" }, /*#__PURE__*/React.createElement(Mail, { size: 16 }), " \uAC15\uC758 \uC758\uB8B0\uD558\uAE30"), /*#__PURE__*/
    React.createElement("a", { href: "lecture.html", className: "btn btn--ghost" }, "\uACFC\uC815\uBCC4 \uC0C1\uC138 \uBCF4\uAE30 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 })), /*#__PURE__*/
    React.createElement("a", { href: "career.html#lectures", className: "btn btn--ghost" }, "\uAC15\uC758 \uC5ED\uB7C9 \uC0C1\uC138 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 }))
    )
    )
    )
    ));

}

/* ============================================================ ABOUT — 스크롤 스토리
 * 섹션이 화면에 고정된 동안 스크롤 진행도(0→1)에 따라 문장이 한 줄씩 켜지고,
 * 오른쪽 사진이 프로필 → 발표 → 청년의날 순으로 바뀐다. 좁은 화면·모션 최소화 환경에서는 일반 배치. */
/* 소개 — 서술 문단 대신 [문제 → 설계] 한 줄 + 실적 배지 + 구분 라벨 */
const ABOUT_SCAN = [
["반복 송무 → 법률 AX 3종 · 업무 자동화", "공식 도입", "actual"],
["필요한 도구 → 직접 만들어 배포(집캐치 · Trial Brief · 범용 AX)", "공개 배포", "demo"],
["현장의 문제 → 국민 대토론회 정책 제안 · 발표", "자산분과 1위", "actual"]];

const STORY_LINES = ["조직에서 반복되는 문제를 찾고,", "기술로 풀 수 있는 부분을", "시스템으로 옮깁니다."];
const STORY_SHOTS = [
{ name: "profile-main", src: "images/profile-main-450.jpg", srcSet: "images/profile-main-450.jpg 450w, images/profile-main-700.jpg 700w, images/profile-main.jpg 1086w",
  alt: "김유빈 공식 프로필 사진", chip: "공식 프로필", cap: "김유빈" },
{ name: "ssafy-presentation", src: "images/ssafy-presentation-700.jpg", srcSet: "images/ssafy-presentation-500.jpg 500w, images/ssafy-presentation-700.jpg 700w, images/ssafy-presentation.jpg 1016w",
  alt: "김유빈 활동 기록 — 삼성청년SW·AI아카데미(SSAFY) 13기 프로젝트 발표", chip: "SSAFY 13기", cap: "프로젝트 아키텍처 발표" },
{ name: "youth-day-selfie", src: "images/youth-day-selfie-600.jpg", pos: "30% 50%",
  alt: "김유빈 — 2026 청년의날 기념행사에서 대통령과 함께한 셀프 촬영", chip: "청년의날 2026", cap: "청와대 청년의날 — 대통령과 함께" }];


/* 소개 — 한 편의 다큐멘터리처럼. 진행도 --p(0~1) 하나로 세 장면이 이어진다.
 * 다음 사진은 액자 안에서 옆으로 열리며(가면을 transform 으로 — clip-path 없음) 들어오고,
 * 앞 사진은 카메라가 지나가듯 커지며 반대쪽으로 밀려난다. 글은 같은 진행도로 함께 움직인다.
 * 넓은 화면: 섹션이 고정된 동안 진행 · 좁은 화면: 액자가 화면을 지나가는 동안 진행 */
function About() {
  const ref = React.useRef(null);
  const frameRef = React.useRef(null);
  const mediaRef = React.useRef(null);
  const [stage, setStage] = React.useState({ lines: 0, body: false });
  /* 화면 높이가 낮으면(노트북 · 창 줄임) 고정 장면 아래가 잘린다 — 내용이 화면에 다 들어가지 않으면 고정을 풀고 보통 흐름으로 */
  const [flow, setFlow] = React.useState(false);
  const flowRef = React.useRef(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const grid = el.querySelector(".story__grid");
      const nav = document.querySelector("header.hnav");
      const f = !!grid && window.innerWidth > 900 && grid.offsetHeight + (nav ? nav.offsetHeight : 80) + 32 > window.innerHeight;
      if (f !== flowRef.current) {flowRef.current = f;setFlow(f);window.dispatchEvent(new Event("scroll"));}
    };
    measure();
    const t = setTimeout(measure, 1200);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    window.addEventListener("resize", measure, { passive: true });
    return () => {clearTimeout(t);window.removeEventListener("resize", measure);};
  }, []);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const wide = window.matchMedia("(min-width: 901px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        let p = 1;
        if (!calm.matches && !flowRef.current) {
          const vh = window.innerHeight;
          if (wide.matches) {
            const r = el.getBoundingClientRect(),span = r.height - vh;
            p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
          } else if (frameRef.current) {
            const f = frameRef.current.getBoundingClientRect();
            p = Math.min(1, Math.max(0, (vh * 0.9 - f.top) / (vh * 0.9)));
          }
        }
        if (mediaRef.current) mediaRef.current.style.setProperty("--p", p.toFixed(4)); /* 사진 쪽에만 — 섹션 전체 재계산을 피한다 */
        let lines = 0;
        for (let i = 0; i < STORY_LINES.length; i++) if (p >= 0.04 + i * 0.12) lines = i + 1;
        const body = p >= 0.42;
        setStage((st) => st.lines === lines && st.body === body ? st : { lines, body });
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on, { passive: true });
    return () => {window.removeEventListener("scroll", on);window.removeEventListener("resize", on);cancelAnimationFrame(raf);};
  }, []);
  const lineOn = (i) => i < stage.lines;
  /* 장면 i 의 들어옴(--in)·나감(--out) — 앞 장면의 나감이 곧 다음 장면의 들어옴 */
  const io = (i) => ({ "--in": i === 0 ? "1" : `var(--u${i})`, "--out": i === STORY_SHOTS.length - 1 ? "0" : `var(--u${i + 1})` });

  return (/*#__PURE__*/
    React.createElement("section", { id: "about", ref: ref, className: "story" + (flow ? " story--flow" : "") }, /*#__PURE__*/
    React.createElement("div", { className: "story__sticky" }, /*#__PURE__*/
    React.createElement("div", { className: "wrap story__grid" }, /*#__PURE__*/
    React.createElement("div", { className: "story__copy" }, /*#__PURE__*/
    React.createElement("p", { className: "sh__no font-ko" }, "01 \uC18C\uAC1C"), /*#__PURE__*/
    React.createElement("h3", { className: "story__lead font-myeongjo" },
    STORY_LINES.map((l, i) => /*#__PURE__*/React.createElement("span", { key: l, className: "story__line" + (lineOn(i) ? " on" : "") }, l))
    ), /*#__PURE__*/
    React.createElement("div", { className: "story__body" + (stage.body ? " on" : "") }, /*#__PURE__*/
    React.createElement("ul", { className: "scan font-ko", "aria-label": "\uD55C\uB208\uC5D0 \uBCF4\uB294 \uC18C\uAC1C" },
    ABOUT_SCAN.map(([line, badge, kind]) => /*#__PURE__*/
    React.createElement("li", { key: line }, /*#__PURE__*/React.createElement("b", null, line), /*#__PURE__*/React.createElement("span", { className: "scan__badge" }, badge), /*#__PURE__*/React.createElement("i", { className: "cx__kind cx__kind--" + kind }, CASE_KIND[kind]))
    )
    ), /*#__PURE__*/
    React.createElement("p", { className: "signature font-script", "aria-hidden": "true" }, "Yubin Kim"), /*#__PURE__*/
    React.createElement("p", { className: "story__addr font-ko" }, /*#__PURE__*/React.createElement(MapPin, { size: 15 }), " \uC11C\uC6B8"), /*#__PURE__*/
    React.createElement("div", { className: "story__links" }, /*#__PURE__*/
    React.createElement("a", { href: "career.html", className: "btn" }, "\uACBD\uB825 \uC0C1\uC138 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 })), /*#__PURE__*/
    React.createElement("a", { href: "gallery.html", className: "btn btn--ghost" }, "\uD65C\uB3D9 \uAC24\uB7EC\uB9AC ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 }))
    )
    )
    ), /*#__PURE__*/

    React.createElement("div", { className: "story__media", ref: mediaRef }, /*#__PURE__*/
    React.createElement("div", { className: "story__frame", ref: frameRef },
    STORY_SHOTS.map((m, i) => /*#__PURE__*/
    React.createElement("div", { key: m.name, className: "story__shot", style: io(i) }, /*#__PURE__*/
    React.createElement("div", { className: "story__shot-in" }, /*#__PURE__*/
    React.createElement(Pic, { name: m.name, fallback: m.src, className: "story__img",
      sizes: "(max-width: 900px) 88vw, 34vw", alt: m.alt, loading: "lazy", style: m.pos ? { objectPosition: m.pos } : undefined })
    )
    )
    ), /*#__PURE__*/
    React.createElement("span", { className: "story__count font-sans", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("b", null, "01"), /*#__PURE__*/React.createElement("b", null, "02"), /*#__PURE__*/React.createElement("b", null, "03"), /*#__PURE__*/React.createElement("i", null, "/ 03"))
    ), /*#__PURE__*/
    React.createElement("div", { className: "story__caps" },
    STORY_SHOTS.map((m, i) => /*#__PURE__*/
    React.createElement("p", { key: m.chip, className: "story__cap", style: io(i) }, /*#__PURE__*/
    React.createElement("span", { className: "font-sans" }, String(i + 1).padStart(2, "0"), " \xB7 ", m.chip), /*#__PURE__*/
    React.createElement("em", { className: "font-ko" }, m.cap)
    )
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "story__prog", "aria-hidden": "true" }, /*#__PURE__*/React.createElement("i", null))
    )
    )
    )
    ));

}

/* ============================================================ CONTACT + FOOTER */
function Contact() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "contact", ref: ref, style: { position: "relative", background: "var(--ink)", color: "var(--ecru)", padding: "clamp(40px,7vw,84px) 0 0", overflow: "hidden" } }, /*#__PURE__*/
    React.createElement("div", { className: "contact-photo", "aria-hidden": "true" }, /*#__PURE__*/React.createElement(Pic, { name: "footer-seoul", fallback: "images/footer-seoul-1000.jpg?v=2", sizes: "100vw", loading: "lazy" })), /*#__PURE__*/
    React.createElement("div", { className: "contact-photo__scrim", "aria-hidden": "true" }), /*#__PURE__*/
    React.createElement("div", { className: "seal", "aria-hidden": "true" }, /*#__PURE__*/
    React.createElement("svg", { viewBox: "0 0 120 120" }, /*#__PURE__*/
    React.createElement("defs", null, /*#__PURE__*/
    React.createElement("path", { id: "sealArc", d: "M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0", fill: "none" })
    ), /*#__PURE__*/
    React.createElement("circle", { cx: "60", cy: "60", r: "57", fill: "none", stroke: "currentColor", strokeWidth: "1.3" }), /*#__PURE__*/
    React.createElement("circle", { cx: "60", cy: "60", r: "32", fill: "none", stroke: "currentColor", strokeWidth: "0.9" }), /*#__PURE__*/
    React.createElement("text", { fontSize: "9.2", letterSpacing: "2.2", fill: "currentColor", fontFamily: "Inter, Pretendard, sans-serif", fontWeight: "600" }, /*#__PURE__*/
    React.createElement("textPath", { href: "#sealArc" }, "AI \xD7 \uC815\uCC45 \xB7 \uD604\uC7A5 \uC2E4\uBB34 \xB7 \uC11C\uC6B8 \xB7 \uAE40\uC720\uBE48 \xB7 \uC544\uB730\uB9AC\uC5D0 AX \xB7")
    ), /*#__PURE__*/
    React.createElement("text", { x: "60", y: "68.5", textAnchor: "middle", fontFamily: "Cormorant Garamond, serif", fontWeight: "600", fontSize: "26", fill: "currentColor" }, "YK")
    )
    ), /*#__PURE__*/
    React.createElement("div", { className: "wrap reveal", style: { position: "relative", zIndex: 2, textAlign: "center", paddingBottom: "clamp(70px,10vw,120px)" } }, /*#__PURE__*/
    React.createElement("p", { className: "signature signature--light font-script", "aria-hidden": "true" }, "Yubin Kim"), /*#__PURE__*/
    React.createElement("p", { className: "contact-eyebrow font-ko" }, "\uCC44\uC6A9 \xB7 \uD611\uC5C5 \uC81C\uC548"), /*#__PURE__*/
    React.createElement("h2", { className: "contact-title contact-title--ko font-myeongjo" }, "\uB2E4\uC74C\uC5D0 \uD480 \uBB38\uC81C\uB97C", /*#__PURE__*/
    React.createElement("br", null), /*#__PURE__*/React.createElement("em", null, "\uD568\uAED8 \uC815\uC758\uD558\uACE0 \uC2F6\uC2B5\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("p", { className: "font-ko", style: { color: "rgba(249,246,240,.78)", maxWidth: 600, margin: "26px auto 40px", lineHeight: 1.75, fontSize: "1.05rem" } }, "AI \uC804\uB7B5 \xB7 \uC5C5\uBB34 \uC790\uB3D9\uD654, \uBC95\uB960 \xB7 \uBD80\uB3D9\uC0B0\uC758 \uB514\uC9C0\uD138 \uC804\uD658, \uC815\uCC45\uACFC \uAE30\uC220\uC774 \uB9CC\uB098\uB294 \uACFC\uC81C\uC5D0 \uAD00\uD574 \uD568\uAED8 \uC774\uC57C\uAE30\uD558\uACE0 \uC2F6\uC2B5\uB2C8\uB2E4.", /*#__PURE__*/
    React.createElement("br", null), "\uAC1C\uC778 \uBA54\uC77C\uB85C \uC5F0\uB77D \uC8FC\uC2DC\uBA74 \uC131\uC2E4\uD788 \uD68C\uC2E0\uB4DC\uB9AC\uACA0\uC2B5\uB2C8\uB2E4."
    ), /*#__PURE__*/
    React.createElement("p", { className: "ct-roles font-ko" }, /*#__PURE__*/
    React.createElement("a", { href: "#ax-desk" }, /*#__PURE__*/React.createElement("b", null, "AX \xB7 \uC5C5\uBB34\uC790\uB3D9\uD654"), " \uD3EC\uC9C0\uC158\uC774\uB77C\uBA74 \u2014 \uBC95\uB960 AX 3\uC885 \xB7 \uBC94\uC6A9 AX 3\uC885 \u2192"), /*#__PURE__*/
    React.createElement("a", { href: "#trial-brief" }, /*#__PURE__*/React.createElement("b", null, "\uC11C\uBE44\uC2A4 \uAE30\uD68D \xB7 PM"), " \uD3EC\uC9C0\uC158\uC774\uB77C\uBA74 \u2014 Trial Brief \xB7 \uC9D1\uCE90\uCE58 \u2192")
    ), /*#__PURE__*/
    React.createElement("p", { className: "ct-quick font-ko" }, /*#__PURE__*/
    React.createElement("a", { href: "resume.pdf", download: "\uAE40\uC720\uBE48_Resume.pdf" }, "R\xE9sum\xE9 PDF"), /*#__PURE__*/
    React.createElement("a", { href: "mailto:yubin120866@gmail.com?subject=%5B%EB%B9%84%EA%B3%B5%EA%B0%9C%20%EA%B8%B0%EB%A1%9D%20%EC%97%B4%EB%9E%8C%20%EB%AC%B8%EC%9D%98%5D%20%EA%B9%80%EC%9C%A0%EB%B9%88%20%ED%8F%AC%ED%8A%B8%ED%8F%B4%EB%A6%AC%EC%98%A4" }, "\uBE44\uACF5\uAC1C \uAE30\uB85D \uC5F4\uB78C \uBB38\uC758")
    ), /*#__PURE__*/
    React.createElement("div", { style: { display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" } }, /*#__PURE__*/
    React.createElement("a", { href: "mailto:yubin120866@gmail.com", className: "btn", style: { background: "var(--ecru)", color: "var(--ink)", borderColor: "var(--ecru)" } }, /*#__PURE__*/
    React.createElement(Mail, { size: 16 }), " \uC774\uBA54\uC77C \uBCF4\uB0B4\uAE30"
    ), /*#__PURE__*/
    React.createElement("a", { href: "career.html", className: "btn btn--ghost", style: { color: "var(--ecru)", borderColor: "var(--ecru)", boxShadow: "none" } }, "\uACBD\uB825 \uC0C1\uC138 ", /*#__PURE__*/
    React.createElement(ArrowUpRight, { size: 14 })
    ), /*#__PURE__*/
    React.createElement("button", { type: "button", id: "copyMail", className: "btn btn--ghost", style: { color: "var(--ecru)", borderColor: "var(--ecru)", boxShadow: "none" } }, "\uC774\uBA54\uC77C \uC8FC\uC18C \uBCF5\uC0AC"

    ), /*#__PURE__*/
    React.createElement("a", { href: "yubin-kim.vcf", download: "yubin-kim.vcf", className: "btn btn--ghost", style: { color: "var(--ecru)", borderColor: "var(--ecru)", boxShadow: "none" } }, "\uC5F0\uB77D\uCC98 \uC800\uC7A5"

    ), /*#__PURE__*/
    React.createElement("button", { type: "button", id: "shareSite", className: "btn btn--ghost", style: { color: "var(--ecru)", borderColor: "var(--ecru)", boxShadow: "none" } }, "\uD3EC\uD2B8\uD3F4\uB9AC\uC624 \uACF5\uC720"

    )
    )
    ), /*#__PURE__*/
    React.createElement(Footer, null)
    ));

}

/* ============================================================ CHANNELS — 기록·홍보 채널(PR) */
/* 최근 글은 각 채널 공식 RSS 에서 2026-10-23 에 옮겨 적은 것(제목·날짜·주소 원문 그대로). 팔로워 수 등 확인하지 않은 수치는 쓰지 않는다. */
const CH_ICON = {
  ig: /*#__PURE__*/React.createElement("svg", { viewBox: "0 0 24 24", width: "22", height: "22", "aria-hidden": "true", fill: "none", stroke: "currentColor", strokeWidth: "1.8" }, /*#__PURE__*/React.createElement("rect", { x: "3", y: "3", width: "18", height: "18", rx: "5" }), /*#__PURE__*/React.createElement("circle", { cx: "12", cy: "12", r: "4" }), /*#__PURE__*/React.createElement("circle", { cx: "17.5", cy: "6.5", r: "1", fill: "currentColor", stroke: "none" })),
  nb: /*#__PURE__*/React.createElement("svg", { viewBox: "0 0 24 24", width: "22", height: "22", "aria-hidden": "true", fill: "currentColor" }, /*#__PURE__*/React.createElement("path", { d: "M4 4h4.6l6.8 9.6V4H20v16h-4.6L8.6 10.4V20H4z" })),
  ts: /*#__PURE__*/React.createElement("svg", { viewBox: "0 0 24 24", width: "22", height: "22", "aria-hidden": "true", fill: "currentColor" }, /*#__PURE__*/React.createElement("circle", { cx: "6", cy: "6", r: "2.6" }), /*#__PURE__*/React.createElement("circle", { cx: "12", cy: "6", r: "2.6" }), /*#__PURE__*/React.createElement("circle", { cx: "18", cy: "6", r: "2.6" }), /*#__PURE__*/React.createElement("circle", { cx: "12", cy: "12", r: "2.6" }), /*#__PURE__*/React.createElement("circle", { cx: "12", cy: "18", r: "2.6" }))
};
const CHANNELS = [
{ k: "nb", name: "네이버 블로그", handle: "blog.naver.com/yubinxe", url: "https://blog.naver.com/yubinxe", tone: "#03A94D", label: "현장과 사유",
  pitch: "AI 전략기획 · 청년정책. 부동산 · 법률 현장의 업무를 AI로 자동화하며, 부동산·정책 현장의 질문과 독서·예술의 사유를 기록합니다.",
  tags: ["현장과 사유", "정책·도시 분석", "전시와 예술", "영화와 시선"],
  posts: [["청와대에서 보낸 청년의날 행사, 한 달 뒤 다시 생각하는 청년정책과 기억들", "2026.10.21", "https://blog.naver.com/yubinxe/224449296593"],
  ["한경 집코노미 2026 부스 참여 후기 — 직접 개발한 부동산 관련 서비스를 코엑스 현장에서 선보이다", "2026.10.19", "https://blog.naver.com/yubinxe/224446565096"],
  ["트렌드 코리아 2027 발표회 후기 — AI를 활용하여 무엇을 위해 어떻게 만들어낼 것인가", "2026.10.12", "https://blog.naver.com/yubinxe/224439232761"]] },
{ k: "ts", name: "티스토리", handle: "yubinxe.tistory.com", url: "https://yubinxe.tistory.com/", tone: "#E8501E", label: "대외 활동",
  pitch: "현장에서 보고 들은 것을 적고, 판단의 근거로 다시 접목합니다. AI 전략 기획 · 청년 정책 · 재테크 및 부동산.",
  tags: ["대외 활동", "청년 활동", "SSAFY"],
  posts: [["트렌드 코리아 2027 김난도 교수 키워드 발표회 후기 — ALPHA SHEEP과 10대 키워드", "2026.10.11", "https://yubinxe.tistory.com/4"],
  ["국민통합위원회 국민 대토론회 후기 — 단 2시간 만에 AI로 청년 자산 정책 설계 및 제안서 작성, PPT 제작 후 발표까지", "2026.10.02", "https://yubinxe.tistory.com/3"]] },
{ k: "ig", name: "Instagram", handle: "@yubinxe", url: "https://www.instagram.com/yubinxe/", tone: "#C13584", label: "AI 비주얼",
  pitch: "생성형 AI로 만든 카드뉴스와 시네마틱 영상을 올립니다. 분석을 2030 세대가 실제로 보는 형식으로 옮기는 채널입니다.",
  tags: ["AI 카드뉴스", "시네마틱 영상", "브랜드 필름"],
  posts: [["6·3 지방선거 AI 카드뉴스 6종 & 내레이션 영상 — GPT Image-2 · Suno AI · ElevenLabs", "작업물", "#ed-01"]] }];

/* 현장 기록(Visual Journal) — 포트폴리오에 실린 본인 사진. Instagram 게시물이라고 하지 않는다.
 * 들어올 때: 큰 사진이 시야로 커지고, 나머지는 서로 다른 거리(--dz)에서 다른 속도로 떠오른다(--cp, cine.js)
 * 누르면: 그 사진이 제자리에서 떨어져 화면 가득 커지고(FLIP), 맥락과 원래 출처 링크가 아래에서 올라온다. 닫으면 제자리로 */
const JOURNAL = [
{ name: "youth-day-selfie", src: "images/youth-day-selfie.jpg", t: "청와대 청년의날 — 대통령과 함께", when: "2026 청년의날 · 청와대", dz: 0.2, lead: true,
  d: "대통령이 주관한 청년의날 기념행사에 청년 대표로 초청되어 참석했습니다.",
  links: [{ l: "갤러리에서 보기", h: "gallery.html#youth-day" }, { l: "블로그 글", h: "https://blog.naver.com/yubinxe/224449296593" }] },
{ name: "rei-day", src: "images/rei-day.jpg", t: "제11회 부동산산업의 날 — 집캐치 발표 · 시연", when: "2026. 11. 11 · 건설회관", dz: 0.5,
  d: "KREMA 홍보부스에서 직접 만든 집캐치를 발표 · 시연했습니다. 한국경제 · 중앙일보가 이날 집캐치를 실명으로 소개했습니다.",
  links: [{ l: "갤러리에서 보기", h: "gallery.html#rei-day" }, { l: "한국경제 보도", h: "https://www.hankyung.com/article/202611110211i" }] },
{ name: "moef-group", src: "images/moef-group.jpg", t: "재정경제부 제1차관 청년 간담회", when: "2026. 10. 27 · SVC Seoul", dz: 1,
  d: "권대영 재정경제부 제1차관의 청년 현장방문 및 간담회에 참석했습니다.",
  links: [{ l: "갤러리에서 보기", h: "gallery.html#moef-youth" }, { l: "보도 · 노컷뉴스", h: "https://nocutnews.co.kr/news/6597825" }] },
{ img: "images/debate-pitch-600.jpg", src: "images/debate-pitch.jpg", t: "국민 대토론회 — 자산분과 정책 제안 발표", when: "2026. 9. 29 · aT센터", dz: 0.6,
  d: "청년 미래배당펀드팀으로 자산분과 본무대에서 발표했습니다 — 참여 팀 중 1위. 제안이며 정책 채택이 아닙니다.",
  links: [{ l: "갤러리에서 보기", h: "gallery.html#national-debate" }] },
{ img: "images/seocho-appoint-600.jpg", src: "images/seocho-appoint.jpg", t: "제9기 서초청년네트워크 — 부위원장 위촉", when: "2026. 9. 9 · 서초구 발대식", dz: 0.9,
  d: "제9기 서초청년네트워크 발대식에서 전성수 서초구청장에게 부위원장 위촉장을 받았습니다. 위촉 기간은 2027. 6. 30까지입니다.",
  links: [{ l: "갤러리에서 보기", h: "gallery.html#seocho-youth" }] },
{ img: "images/zipconomy-demo-600.jpg", src: "images/zipconomy-demo.jpg", t: "한경 집코노미 박람회 — 집캐치 시연", when: "2026. 9. 30 · 코엑스 D홀", dz: 1.3,
  d: "KREMA AI 전시관 부스에서 직접 만든 집캐치와 감정평가사 필드워크를 시연하고 질문을 받았습니다.",
  links: [{ l: "갤러리에서 보기", h: "gallery.html#zipconomy" }, { l: "블로그 글", h: "https://blog.naver.com/yubinxe/224446565096" }] },
{ name: "ssafy-presentation", src: "images/ssafy-presentation.jpg", t: "SSAFY 13기 — 프로젝트 아키텍처 발표", when: "삼성청년SW·AI아카데미", dz: 0.8,
  d: "삼성청년SW·AI아카데미 13기에서 프로젝트 아키텍처를 발표했습니다.",
  links: [{ l: "갤러리에서 보기", h: "gallery.html#g-ssafy-presentation" }] },
{ name: "fw-gwanghwamun", src: "images/fw-gwanghwamun.jpg", t: "감정평가사 필드워크 — 광화문에서 시작", when: "직접 만든 3D 실지조사 시뮬레이터", dz: 1.6,
  d: "서울을 직접 걸으며 의뢰 수임부터 등기촉탁까지 5단계를 수행하는 3D 학습 게임의 첫 장면입니다.",
  links: [{ l: "작업 카드", h: "#ed-10" }, { l: "필드워크 체험", h: "https://appraiser-fieldwork.vercel.app/" }] }];

function PhotoJournal() {
  const [open, setOpen] = React.useState(-1);
  const thumbs = React.useRef([]),big = React.useRef(null),box = React.useRef(null),closing = React.useRef(false);
  React.useEffect(() => {
    if (open < 0) return;
    closing.current = false;
    flipFrom(thumbs.current[open], big.current, false);
  }, [open]);
  const close = () => {
    if (closing.current) return;
    closing.current = true;
    const k = open;
    flipFrom(thumbs.current[k], big.current, true).then(() => setOpen(-1));
  };
  useStageDialog(open >= 0, box, close);
  const J = open >= 0 ? JOURNAL[open] : null;
  return (/*#__PURE__*/
    React.createElement("div", { className: "jr", "data-cine": "pass" }, /*#__PURE__*/
    React.createElement("header", { className: "jr__head reveal" }, /*#__PURE__*/
    React.createElement("p", { className: "eyebrow" }, "Visual Journal \u2014 \uD604\uC7A5 \uAE30\uB85D"), /*#__PURE__*/
    React.createElement("h3", { className: "font-myeongjo" }, "\uD604\uC7A5\uC5D0\uC11C \uB0A8\uAE34 \uC7A5\uBA74\uB4E4"), /*#__PURE__*/
    React.createElement("p", { className: "jr__note font-ko" }, "\uD3EC\uD2B8\uD3F4\uB9AC\uC624\uC5D0 \uC2E4\uB9B0 \uBCF8\uC778 \uC0AC\uC9C4\uC785\uB2C8\uB2E4. Instagram \uAC8C\uC2DC\uBB3C\uC744 \uC62E\uACA8 \uC628 \uAC83\uC774 \uC544\uB2C8\uB77C, \uAC01 \uC0AC\uC9C4\uC758 \uC6D0\uB798 \uAE30\uB85D(\uAC24\uB7EC\uB9AC \xB7 \uBE14\uB85C\uADF8 \xB7 \uBCF4\uB3C4)\uC73C\uB85C \uC774\uC5B4\uC9D1\uB2C8\uB2E4.")
    ), /*#__PURE__*/
    React.createElement("ul", { className: "jr__grid" },
    JOURNAL.map((j, i) => /*#__PURE__*/
    React.createElement("li", { key: j.t, className: "jr__item" + (j.lead ? " jr__item--lead" : ""), style: { "--dz": j.dz, "--i": i } }, /*#__PURE__*/
    React.createElement("button", { type: "button", className: "jr__btn", onClick: () => setOpen(i), "aria-haspopup": "dialog", "aria-label": j.t + " 크게 보기" }, /*#__PURE__*/
    React.createElement("span", { className: "jr__frame", ref: (n) => thumbs.current[i] = n },
    j.name ? /*#__PURE__*/React.createElement(Pic, { name: j.name, fallback: j.src, sizes: j.lead ? "(max-width: 760px) 92vw, 52vw" : "(max-width: 760px) 46vw, 24vw", alt: "", loading: "lazy" }) : /*#__PURE__*/
    React.createElement("img", { src: j.img, alt: "", loading: "lazy", decoding: "async" })
    ), /*#__PURE__*/
    React.createElement("span", { className: "jr__cap" }, /*#__PURE__*/React.createElement("b", { className: "font-ko" }, j.t), /*#__PURE__*/React.createElement("small", { className: "font-sans" }, j.when))
    )
    )
    )
    ),
    J && ReactDOM.createPortal(/*#__PURE__*/
      React.createElement("div", { className: "jrv", role: "dialog", "aria-modal": "true", "aria-label": J.t, ref: box, onClick: close }, /*#__PURE__*/
      React.createElement("figure", { className: "jrv__fig", ref: big, onClick: (ev) => ev.stopPropagation() }, /*#__PURE__*/
      React.createElement("img", { src: J.src, alt: "김유빈 활동 기록 — " + J.t, decoding: "async" })
      ), /*#__PURE__*/
      React.createElement("div", { className: "jrv__info", onClick: (ev) => ev.stopPropagation() }, /*#__PURE__*/
      React.createElement("p", { className: "jrv__when font-sans" }, J.when), /*#__PURE__*/
      React.createElement("h4", { className: "font-ko" }, J.t), /*#__PURE__*/
      React.createElement("p", { className: "font-ko" }, J.d), /*#__PURE__*/
      React.createElement("div", { className: "jrv__links" },
      J.links.map(({ l, h }) => /*#__PURE__*/React.createElement("a", _extends({ key: h, href: h, className: "font-sans" }, /^https?:/.test(h) ? { target: "_blank", rel: "noreferrer" } : {}, { onClick: () => {if (!/^https?:/.test(h)) setOpen(-1);} }), l, " ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 13 }))), /*#__PURE__*/
      React.createElement("button", { type: "button", className: "jrv__close font-sans", onClick: close }, "\uB2EB\uAE30 \u2715")
      )
      )
      ),
      document.body
    )
    ));

}

/* Instagram 피드 미리보기 대신 — 채널 카드는 소개만, 사진은 아래 현장 기록으로 */
function Channels() {
  const ref = useReveal();
  return (/*#__PURE__*/
    React.createElement("section", { id: "channels", ref: ref, className: "ch-sec", style: { position: "relative", padding: "clamp(80px,12vw,150px) 0" } }, /*#__PURE__*/
    React.createElement("div", { className: "wrap", style: { position: "relative", zIndex: 1 } }, /*#__PURE__*/
    React.createElement(SectionHead, { no: "\uAE30\uB85D", ko: "\uC77C\uD55C \uACFC\uC815\uC744 \uAE30\uB85D\uD558\uB294 \uCC44\uB110", en: "Channels & Journal" }), /*#__PURE__*/
    React.createElement("p", { className: "ch-lede font-myeongjo reveal" }, "\uD604\uC7A5\uC5D0\uC11C \uBCF4\uACE0, \uB9CC\uB4E4\uACE0, \uAE30\uB85D\uD569\uB2C8\uB2E4. ", /*#__PURE__*/React.createElement("span", null, "\uC77C\uD55C \uACFC\uC815\uACFC \uC0DD\uAC01\uC740 \uC138 \uCC44\uB110\uC5D0 \uBA3C\uC800 \uC62C\uB77C\uC635\uB2C8\uB2E4.")), /*#__PURE__*/
    React.createElement("div", { className: "ch-grid" },
    CHANNELS.map((c, i) => /*#__PURE__*/
    React.createElement("article", { key: c.k, className: "ch-card reveal" + (i === 0 ? " ch-card--lead" : ""), style: { "--ch": c.tone, transitionDelay: `${i * 90}ms` } }, /*#__PURE__*/
    React.createElement("header", { className: "ch-head" }, /*#__PURE__*/
    React.createElement("span", { className: "ch-ico" }, CH_ICON[c.k]), /*#__PURE__*/
    React.createElement("div", null, /*#__PURE__*/React.createElement("b", { className: "font-ko" }, c.name), /*#__PURE__*/React.createElement("small", { className: "font-sans" }, c.handle)), /*#__PURE__*/
    React.createElement("span", { className: "ch-label font-sans" }, c.label)
    ), /*#__PURE__*/
    React.createElement("p", { className: "ch-pitch font-ko" }, c.pitch), /*#__PURE__*/
    React.createElement("ul", { className: "ch-tags font-sans", "aria-label": c.name + " 분류" }, c.tags.map((t) => /*#__PURE__*/React.createElement("li", { key: t }, t))), /*#__PURE__*/
    React.createElement("ol", { className: "ch-posts", "aria-label": c.name + " 최근 글" },
    c.posts.map(([t, d, u]) => /*#__PURE__*/
    React.createElement("li", { key: t }, /*#__PURE__*/React.createElement("a", _extends({ href: u }, u.startsWith("#") ? {} : { target: "_blank", rel: "noopener" }, { className: "font-ko" }), /*#__PURE__*/React.createElement("time", { className: "font-sans" }, d), /*#__PURE__*/React.createElement("span", null, t)))
    )
    ), /*#__PURE__*/
    React.createElement("a", { className: "lc-cta font-sans", href: c.url, target: "_blank", rel: "me noopener" }, c.name, " \uBC29\uBB38 ", /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 }))
    )
    )
    ), /*#__PURE__*/
    React.createElement(PhotoJournal, null), /*#__PURE__*/
    React.createElement("p", { className: "lc-note font-sans reveal" }, "\uCD5C\uADFC \uAE00\uC740 \uAC01 \uCC44\uB110 RSS \uAE30\uC900(2026.10.23) \xB7 \uCC44\uB110 \uC774\uB984\uC744 \uB204\uB974\uBA74 \uC0C8 \uCC3D\uC5D0\uC11C \uC5F4\uB9BD\uB2C8\uB2E4.")
    )
    ));

}

/* 본인이 운영하는 공개 채널 — index.html Person.sameAs 와 같은 목록을 유지한다(test/seo.test.mjs). */
const OFFICIAL_CHANNELS = [
["GitHub", "https://github.com/yubinxe"],
["Instagram", "https://www.instagram.com/yubinxe/"],
["티스토리", "https://yubinxe.tistory.com/"],
["네이버 블로그", "https://blog.naver.com/yubinxe"]];


function Footer() {
  return (/*#__PURE__*/
    React.createElement("footer", { style: { borderTop: "1px solid rgba(249,246,240,.18)", position: "relative", zIndex: 2 } }, /*#__PURE__*/
    React.createElement("div", { className: "wrap f-links font-sans", style: { display: "flex", flexWrap: "wrap", gap: "10px 26px", paddingTop: 22 } },
    [["소개", "#about"], ["역량", "#composite"], ["프로젝트", "#artifacts"], ["이력", "#trajectory"], ["강의", "#lectures"], ["채널", "#channels"], ["갤러리", "gallery.html"], ["경력 상세", "career.html"]].map(([t, h]) => /*#__PURE__*/
    React.createElement("a", { key: t, href: h }, t)
    ),
    OFFICIAL_CHANNELS.map(([t, h]) => /*#__PURE__*/
    React.createElement("a", { key: h, href: h, rel: "me noopener", target: "_blank" }, t)
    ), /*#__PURE__*/
    React.createElement("a", { href: "mailto:yubin120866@gmail.com", style: { marginLeft: "auto" } }, "yubin120866@gmail.com")
    ), /*#__PURE__*/
    React.createElement("div", { className: "wrap footer-grid", style: { paddingTop: 26, paddingBottom: 26 } }, /*#__PURE__*/
    React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 12, justifySelf: "start" }, className: "font-serif" }, /*#__PURE__*/
    React.createElement("span", { style: { fontWeight: 900, fontSize: 22 } }, "YK"), /*#__PURE__*/
    React.createElement("span", { className: "font-ko", style: { fontSize: ".82rem", color: "rgba(249,246,240,.6)", fontFamily: '"Pretendard", sans-serif', fontWeight: 400 } }, "\uAE40\uC720\uBE48 \xB7 Yubin Kim \u2014 AI Strategy & Consulting")
    ), /*#__PURE__*/
    React.createElement("div", { className: "font-sans", style: { fontSize: ".78rem", color: "rgba(249,246,240,.5)", justifySelf: "center", textAlign: "center" } }, "\xA9 2026 Yubin Kim. All rights reserved."), /*#__PURE__*/
    React.createElement("a", { href: "#top", className: "font-sans", style: { fontSize: ".8rem", color: "var(--ecru)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6, justifySelf: "end" } }, "\uB9E8 \uC704\uB85C ", /*#__PURE__*/
    React.createElement("span", { style: { display: "inline-block", transform: "rotate(-45deg)" } }, /*#__PURE__*/React.createElement(ArrowUpRight, { size: 15 }))
    )
    )
    ));

}

/* ---------- 고르기 + 깊은 링크 — groups[i] 에 든 id 로 들어오면 i 를 고르고 그 자리로 ---------- */
function useHashPick(groups) {
  const [sel, setSel] = React.useState(0);
  React.useEffect(() => {
    const go = () => {
      let h = "";try {h = decodeURIComponent(location.hash.slice(1));} catch (e) {return;}
      if (!h) return;
      const i = groups.findIndex((g) => g.indexOf(h) >= 0);
      if (i < 0) return;
      setSel(i);
      requestAnimationFrame(() => requestAnimationFrame(() => {const el = document.getElementById(h);if (el) el.scrollIntoView({ block: "start" });}));
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);
  return [sel, setSel];
}
/* 고른 상세가 화면 아래쪽에 있으면 부드럽게 올려 보여 준다 */
function bringIn(el) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  if (r.top > window.innerHeight * .62 || r.top < 0) el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
}

/* ---------- shared section header ---------- */
/* 'The Composite' → 관사만 가는 이탤릭으로 — 클래식 표제의 리듬 */
/* 섹션 머리 — 한국어가 뜻을 맡고, 영어는 같은 묶음 안에서 전문 용어로 거든다(장식용 대문자 영어 제목 없음) */
function SectionHead({ no, ko, en, lead }) {
  return (/*#__PURE__*/
    React.createElement("header", { className: "sh reveal", "data-no": no && /^\d+/.test(no) ? no.match(/^\d+/)[0] : undefined }, /*#__PURE__*/
    React.createElement("div", { className: "menu-rule", style: { marginBottom: 22 } }, /*#__PURE__*/React.createElement("i", null)),
    no && /*#__PURE__*/React.createElement("p", { className: "sh__no font-ko" }, no), /*#__PURE__*/
    React.createElement("h2", { className: "sh__t" }, /*#__PURE__*/React.createElement("span", { className: "sh__ko font-ko" }, ko.includes(", ") ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", { className: "sh__ka" }, ko.slice(0, ko.indexOf(", ") + 1)), " ", /*#__PURE__*/React.createElement("span", { className: "sh__kb" }, ko.slice(ko.indexOf(", ") + 2))) : ko)),
    lead && /*#__PURE__*/React.createElement("p", { className: "sh__lead font-ko" }, lead)
    ));

}

Object.assign(window, { Nav, IntroSequence, HeroClassic, CategoryHub, Casebook, ThumbBar, Signature, MobileReel, AtelierSection, EntryTracks, CaseIndex, AXCommand, ArtifactsSection, PolicySection, ResearchArchive, Marquee, Composite, Ledger, Trajectory, Lectures, Channels, About, Contact, Footer, SectionHead });
