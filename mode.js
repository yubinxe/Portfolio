/* mode.js v1 — 전체 홈페이지 ↔ 간결 모드(Executive Brief · brief.html) 전환. 의존성 없음 · defer.
 * [data-mode-go="brief" | "full"] 를 누르면: 지금 화면이 살짝 물러나며(축소 · 흐림) 남색 막이 아래에서 올라오고,
 * 가운데 여섯 칸 격자가 하나씩 맞춰진 뒤 이동한다. 도착한 쪽은 같은 남색 막이 위로 걷히며 시작한다
 *   brief 도착: brief.html head 스크립트가 html.ym-enter → 여기서 걷는다
 *   full 도착: polish.js 의 장면 전환 막(sessionStorage yk.pl.t)을 그대로 이어 받아 index 가 걷는다
 * 움직임 줄이기면 바로 이동. 메인 머리띠(설정 캡슐)에 ‘한눈에’ 단추를 끼운다. brief 의 글자 크기(yk.brief.fs)도 여기서 */
(function () {
  var D = document, H = D.documentElement, W = window;
  var calm = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var t = function (s) { return W.ykI18n && W.ykI18n.t ? W.ykI18n.t(s) : s; };
  var onBrief = /\/brief(\.html)?\/?$/.test(location.pathname); /* Vercel 은 확장자 없는 주소(/brief)로 연다 */

  /* ---------- 막(두 페이지 공통 모양 — brief 는 HTML 에 이미 있고, index 에는 여기서 만든다) ---------- */
  var css = D.createElement("style");
  css.textContent =
    ".ym-ov{position:fixed;inset:0;z-index:10050;display:grid;place-items:center;pointer-events:none;background:#13284B;color:#F7F4EE;clip-path:inset(100% 0 0 0);visibility:hidden}" +
    ".ym-ov__in{display:grid;justify-items:center;gap:14px;text-align:center;opacity:0;transform:translateY(18px)}" +
    ".ym-ov__in b{font:500 italic clamp(1.8rem,4.4vw,3rem)/1 'Cormorant Garamond',Georgia,serif;letter-spacing:.06em;color:#EFE3C8}" +
    ".ym-ov__in em{font:700 .8rem/1 'Pretendard Variable',system-ui,sans-serif;font-style:normal;letter-spacing:.3em;color:#C9AE7A}" +
    ".ym-ov__grid{display:grid;grid-template-columns:repeat(3,18px);gap:6px;margin-bottom:6px}" +
    ".ym-ov__grid i{width:18px;height:18px;border:1.5px solid #C9AE7A;opacity:0;transform:scale(.4) rotate(-45deg)}" +
    ".ym-ov__line{position:absolute;left:0;right:0;top:50%;height:1px;background:linear-gradient(90deg,transparent,#C9AE7A,transparent);transform:scaleX(0)}" +
    /* 나가기: 화면이 물러나고 막이 올라온다 */
    "html.ym-out body>*:not(.ym-ov){transition:transform .7s cubic-bezier(.65,0,.35,1),filter .7s,opacity .7s;transform:scale(.94);filter:blur(5px);opacity:.55;transform-origin:50% 40vh}" +
    "html.ym-out .ym-ov,html.ym-enter .ym-ov{visibility:visible}" +
    "html.ym-out .ym-ov{clip-path:inset(0 0 0 0);transition:clip-path .62s cubic-bezier(.76,0,.24,1) .08s}" +
    "html.ym-out .ym-ov__in,html.ym-enter .ym-ov__in{opacity:1;transform:none;transition:opacity .4s ease .38s,transform .6s cubic-bezier(.2,.8,.2,1) .38s}" +
    "html.ym-out .ym-ov__grid i,html.ym-enter .ym-ov__grid i{opacity:1;transform:none;transition:opacity .25s,transform .45s cubic-bezier(.34,1.56,.64,1)}" +
    "html.ym-out .ym-ov__line{transform:scaleX(1);transition:transform .7s cubic-bezier(.65,0,.35,1) .3s}" +
    ".ym-ov__grid i:nth-child(1){transition-delay:.42s!important}.ym-ov__grid i:nth-child(2){transition-delay:.48s!important}.ym-ov__grid i:nth-child(3){transition-delay:.54s!important}.ym-ov__grid i:nth-child(4){transition-delay:.6s!important}.ym-ov__grid i:nth-child(5){transition-delay:.66s!important}.ym-ov__grid i:nth-child(6){transition-delay:.72s!important}" +
    /* 들어오기: 덮인 채 시작해 위로 걷힌다 */
    "html.ym-enter .ym-ov{clip-path:inset(0 0 0 0)}" +
    "html.ym-lift .ym-ov{clip-path:inset(0 0 100% 0)!important;transition:clip-path .75s cubic-bezier(.76,0,.24,1)!important}" +
    "html.ym-lift .ym-ov__in{opacity:0!important;transform:translateY(-16px)!important;transition:opacity .3s,transform .5s!important}" +
    /* 메인 머리띠 단추 · 첫 화면 단추 */
    ".ym-btn{display:inline-flex;align-items:center;gap:5px;flex:none;height:28px;padding:0 10px 0 8px;margin:0 2px;border:1px solid rgba(19,40,75,.28);border-radius:999px;background:rgba(255,255,255,.7);color:#13284B;font:700 11px/1 'Pretendard Variable',system-ui,sans-serif;cursor:pointer;vertical-align:middle;text-decoration:none;position:relative}" +
    ".ym-btn:hover{border-color:#9C7E48}.ym-btn svg{width:12px;height:12px}" +
    "@media (pointer:coarse){.ym-btn::after{content:'';position:absolute;inset:-8px -2px}}" +
    "html.yk-dark .ym-btn{background:rgba(255,255,255,.06);border-color:rgba(236,230,218,.24);color:#ECE6DA}" +
    "header.hnav .ym-btn span{display:none}header.hnav .ym-btn{padding:0 8px}" +
    "@media (max-width:400px){header.hnav .ym-btn{display:none}}" +
    "@media print{.ym-ov,.ym-btn{display:none!important}}";
  (D.head || H).appendChild(css);
  var ov = D.querySelector(".ym-ov");
  function makeOv(full) {
    if (ov) return ov;
    ov = D.createElement("div"); ov.className = "ym-ov"; ov.setAttribute("aria-hidden", "true");
    ov.innerHTML = '<div class="ym-ov__in"><span class="ym-ov__grid"><i></i><i></i><i></i><i></i><i></i><i></i></span><b></b><em></em></div><i class="ym-ov__line"></i>';
    D.body.appendChild(ov);
    return ov;
  }
  function caption(to) {
    var o = makeOv();
    o.querySelector("b").textContent = to === "brief" ? "Executive Brief" : "Full Portfolio";
    o.querySelector("em").textContent = t(to === "brief" ? "한눈에 보기" : "전체 홈페이지");
  }

  /* ---------- 이동 ---------- */
  function go(to, href) {
    if (calm) { location.href = href; return; }
    caption(to);
    try {
      if (to === "brief") sessionStorage.setItem("yk.mode.in", "brief");
      else { sessionStorage.removeItem("yk.mode.in"); sessionStorage.setItem("yk.pl.t", "1"); }
    } catch (e) {}
    H.classList.remove("ym-enter", "ym-lift");
    void ov.offsetWidth;
    H.classList.add("ym-out");
    setTimeout(function () { location.href = href; }, 1050);
  }
  /* polish.js 의 페이지 전환(문서 캡처 단계)보다 먼저 — window 캡처 단계에서 가로챈다 */
  W.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('[data-mode-go], a[href="brief.html"]');
    if (!a) return;
    var to = a.getAttribute("data-mode-go") || "brief", href = a.getAttribute("href") || (to === "brief" ? "brief.html" : "index.html");
    var url; try { url = new URL(href, location.href); } catch (x) { return; }
    if (url.pathname === location.pathname && url.hash) return; /* 같은 페이지 안 이동은 그대로 */
    e.preventDefault(); e.stopImmediatePropagation();
    go(to, url.href);
  }, true);
  /* 뒤로 가기로 돌아왔을 때 물러난 화면이 남지 않게 */
  W.addEventListener("pageshow", function () { H.classList.remove("ym-out"); });
  /* 안전장치 — 어떤 경우에도 들어오기 막이 남지 않게 */
  setTimeout(function () { H.classList.remove("ym-enter"); }, 3000);

  /* ---------- brief 도착 · 글자 크기 ---------- */
  if (onBrief) {
    H.classList.add("bf-js");
    var arrive = function () {
      try { sessionStorage.removeItem("yk.mode.in"); } catch (e) {}
      if (H.classList.contains("ym-enter")) {
        setTimeout(function () { H.classList.add("ym-lift"); }, 450);
        setTimeout(function () { H.classList.add("bf-in"); }, 750);
        setTimeout(function () { H.classList.remove("ym-enter", "ym-lift"); }, 1400);
      } else requestAnimationFrame(function () { H.classList.add("bf-in"); });
    };
    var ready = (W.ykI18n && W.ykI18n.ready) || Promise.resolve();
    ready.then(arrive);
    setTimeout(function () { H.classList.add("bf-in"); H.classList.remove("ym-enter"); }, 2500); /* 안전장치 */
    var fsBtns = [].slice.call(D.querySelectorAll("[data-fs]"));
    var paintFs = function () { var lg = H.classList.contains("bf-lg"); fsBtns.forEach(function (b) { b.setAttribute("aria-pressed", String((b.getAttribute("data-fs") === "lg") === lg)); }); };
    fsBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var lg = b.getAttribute("data-fs") === "lg";
        H.classList.toggle("bf-lg", lg);
        try { if (lg) localStorage.setItem("yk.brief.fs", "lg"); else localStorage.removeItem("yk.brief.fs"); } catch (e) {}
        paintFs();
      });
    });
    paintFs();
    return;
  }

  /* ---------- 메인: 머리띠 설정 캡슐에 ‘한눈에’ 단추 ---------- */
  var GRID = '<svg viewBox="0 0 12 12" aria-hidden="true"><rect x="1" y="1" width="4" height="4" fill="currentColor"/><rect x="7" y="1" width="4" height="4" fill="currentColor"/><rect x="1" y="7" width="4" height="4" fill="currentColor"/><rect x="7" y="7" width="4" height="4" fill="currentColor"/></svg>';
  function mount() {
    var slot = D.querySelector(".hnav__util");
    if (!slot || slot.querySelector(".ym-btn")) return;
    var b = D.createElement("a"); b.href = "brief.html"; b.className = "ym-btn"; b.setAttribute("data-mode-go", "brief");
    b.setAttribute("aria-label", t("간결 모드 — 한눈에 보기")); b.title = t("간결 모드 — 한눈에 보기");
    b.innerHTML = GRID + "<span>" + t("한눈에") + "</span>";
    slot.insertBefore(b, slot.firstChild);
  }
  var tries = 0, iv = setInterval(function () { mount(); if (D.querySelector(".ym-btn") || ++tries > 60) clearInterval(iv); }, 150);
  if ("MutationObserver" in W) { var mt = 0; new MutationObserver(function () { if (mt) return; mt = setTimeout(function () { mt = 0; if (!D.querySelector(".hnav__util .ym-btn")) mount(); }, 300); }).observe(D.body, { childList: true, subtree: true }); }
})();
