/* 자동 생성 파일 — 수정하지 마세요. 원본: app.jsx · 갱신: npm run build */
/* 루트 컴포넌트 — 섹션 조립과 테마 패널 연결.
 * TWEAK_DEFAULTS · PALETTES 는 index.html 인라인 스크립트에 있습니다(편집 패널이 그 블록을 덮어씀). */
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty("--accent", t.accent);
    const p = t.pastels || PALETTES["Original pastels"];
    ["--butter", "--apple", "--sky", "--lilac", "--pink"].forEach((v, i) => r.style.setProperty(v, p[i]));
    document.body.classList.toggle("motion-calm", t.motion === "calm");
  }, [t.accent, t.pastels, t.motion]);

  const palName = Object.keys(PALETTES).find((k) => JSON.stringify(PALETTES[k]) === JSON.stringify(t.pastels)) || "Original pastels";

  return (/*#__PURE__*/
    React.createElement("div", { id: "top" }, /*#__PURE__*/
    React.createElement(Nav, null), /*#__PURE__*/
    React.createElement("main", null, /*#__PURE__*/
    React.createElement(IntroSequence, null), /*#__PURE__*/
    React.createElement(HeroClassic, null), /*#__PURE__*/
    React.createElement(RecentReel, null), /*#__PURE__*/
    React.createElement(Recommend, null), /*#__PURE__*/
    React.createElement(PolicyTry, null), /*#__PURE__*/
    React.createElement(CategoryHub, null), /*#__PURE__*/
    React.createElement(Casebook, null), /*#__PURE__*/
    React.createElement(AXCommand, null), /*#__PURE__*/
    React.createElement(Signature, null), /*#__PURE__*/
    React.createElement(ArtifactsSection, null), /*#__PURE__*/
    React.createElement(PolicySection, null), /*#__PURE__*/
    React.createElement(Composite, null), /*#__PURE__*/
    React.createElement(Ledger, null), /*#__PURE__*/
    React.createElement(ResearchArchive, null), /*#__PURE__*/
    React.createElement(AtelierSection, null), /*#__PURE__*/
    React.createElement(Trajectory, null), /*#__PURE__*/
    React.createElement(Channels, null), /*#__PURE__*/
    React.createElement(Lectures, null), /*#__PURE__*/
    React.createElement(Contact, null)
    ), /*#__PURE__*/
    React.createElement(ThumbBar, null), /*#__PURE__*/

    React.createElement(TweaksPanel, null, /*#__PURE__*/
    React.createElement(TweakSection, { label: "Palette" }), /*#__PURE__*/
    React.createElement(TweakSelect, { label: "Pastel set", value: palName,
      options: Object.keys(PALETTES),
      onChange: (v) => setTweak("pastels", PALETTES[v]) }), /*#__PURE__*/
    React.createElement(TweakColor, { label: "Accent", value: t.accent,
      options: ["#1F2D6B", "#111111", "#1F375D", "#335A99", "#6A4E8C"],
      onChange: (v) => setTweak("accent", v) }), /*#__PURE__*/
    React.createElement(TweakSection, { label: "Motion" }), /*#__PURE__*/
    React.createElement(TweakRadio, { label: "Interaction", value: t.motion,
      options: ["bouncy", "calm"],
      onChange: (v) => setTweak("motion", v) })
    )
    ));

}

/* #root 에는 빌드 시점에 같은 컴포넌트로 미리 렌더한 HTML 이 들어 있다(scripts/prerender.mjs).
 * 검색 수집기는 JS 없이 본문을 읽고, 브라우저는 그 DOM 을 그대로 이어받는다(hydrate). */
const rootEl = document.getElementById("root");
const markMounted = () => {
  document.documentElement.setAttribute("data-app", "ready");
  window.dispatchEvent(new Event("cine:scan")); /* 장면 엔진(cine.js)이 이어받은 DOM 을 다시 찾는다 */
};
function Mounted() {
  React.useEffect(markMounted, []);
  return /*#__PURE__*/React.createElement(App, null);
}
if (rootEl.firstElementChild) ReactDOM.hydrateRoot(rootEl, /*#__PURE__*/React.createElement(Mounted, null));else
ReactDOM.createRoot(rootEl).render(/*#__PURE__*/React.createElement(Mounted, null));
