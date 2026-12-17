/* mnav.js — 모바일 전체 메뉴 (860px 이하에서 헤더의 '메뉴' 버튼이 연다)
 * 버튼은 각 페이지 헤더에 [data-mnav-toggle] 로 들어 있고(메인은 React Nav), 패널은 이 스크립트가 body 끝에 만든다.
 * 접근성: aria-expanded/aria-controls · Esc·바깥·링크 클릭 시 닫기 · 초점 가두기와 복귀 · 열린 동안 스크롤 잠금 */
(function () {
  "use strict";
  if (window.__YK_MNAV__) return;
  window.__YK_MNAV__ = true;

  // Vercel cleanUrls(/gallery)와 GitHub Pages(/Portfolio/gallery.html)를 모두 같은 이름으로 본다
  var path = (location.pathname.split("/").pop() || "index.html").replace(/\.html$/, "") + ".html";
  var onIndex = path === "index.html";
  var base = onIndex ? "" : "index.html";
  var LINKS = [
    ["대표 케이스", base + "#casebook"], ["정책 참여", base + "#policy"], ["부동산 AI", base + "#signature"], ["소개", base + "#about"], ["역량", base + "#composite"], ["실무 사례", base + "#cases"], ["아뜰리에 AX(개인사업)", base + "#atelier"], ["법률 AI 전환", base + "#ax-desk"], ["직접 만든 도구", base + "#artifacts"], ["이력", base + "#trajectory"],
    ["강의", onIndex ? "#lectures" : "lecture.html"], ["채널", base + "#channels"], ["한눈에 보기(간결 모드)", "brief.html"], ["이야기(3분)", "story.html"], ["갤러리", "gallery.html"], ["경력 상세", "career.html"], ["연락", base + "#contact"],
  ];
  var current = { "brief.html": "한눈에 보기(간결 모드)", "story.html": "이야기(3분)", "gallery.html": "갤러리", "lecture.html": "강의", "career.html": "경력 상세" }[path];


  // 메인: 폰 헤더에 현재 섹션·읽은 정도 표시
  if (onIndex) (function () {
    var S = "casebook:대표 케이스,signature:부동산 AI,glance:한눈에,cases:실무 사례,about:소개,composite:역량,atelier:아뜰리에 AX,ax-desk:법률 AI 전환,policy:정책 참여,artifacts:네 가지 도구,research:연구 기록,trajectory:이력,channels:채널,lectures:강의,contact:연락".split(",");
    var bar = document.createElement("div"), tag = document.createElement("a"), cur = "", tk = 0;
    bar.className = "yk-prog"; tag.className = "yk-now font-sans"; tag.href = "#top"; tag.setAttribute("aria-label", "현재 섹션, 맨 위로");
    document.body.append(bar, tag);
    function upd() {
      tk = 0;
      var m = document.documentElement.scrollHeight - innerHeight, nm = "", n = 0, hd = document.querySelector("header.hnav");
      bar.style.transform = "scaleX(" + (m > 0 ? Math.min(1, scrollY / m) : 0) + ")";
      S.forEach(function (x, i) { x = x.split(":"); var e = document.getElementById(x[0]); if (e && e.getBoundingClientRect().top < innerHeight * 0.4) { nm = x[1]; n = i + 1; } });
      tag.classList.toggle("solo", !!(hd && hd.classList.contains("nav-hide")));
      if (nm !== cur) { cur = nm; tag.textContent = nm; /* 섹션 번호는 각 섹션 머리에만 — 여기 번호와 어긋나지 않게 이름만 */ tag.classList.toggle("on", !!nm); }
    }
    /* 이름표는 스크롤하는 동안만 — 멈추면 1.4초 뒤 접어 본문 첫 줄을 가리지 않는다 */
    var idle = 0;
    addEventListener("scroll", function () {
      if (!tk) { tk = 1; requestAnimationFrame(upd); }
      if (cur) tag.classList.add("on");
      clearTimeout(idle); idle = setTimeout(function () { if (!tag.matches(":hover,:focus")) tag.classList.remove("on"); }, 1400);
    }, { passive: true });
    addEventListener("resize", upd); setTimeout(upd, 600);
  })();
  /* 읽는 방향 — 아래로 내려 읽는 동안 html.yk-sdown(폰에서 말풍선 단추가 비켜 섬) · 위로 올리거나 맨 끝이면 해제 */
  (function () {
    var y0 = scrollY, t = 0, H = document.documentElement;
    addEventListener("scroll", function () {
      if (t) return; t = requestAnimationFrame(function () {
        t = 0; var y = scrollY, end = y + innerHeight >= H.scrollHeight - 80;
        if (y > y0 + 8 && y > 240 && !end) H.classList.add("yk-sdown");
        else if (y < y0 - 8 || end || y < 240) H.classList.remove("yk-sdown");
        if (Math.abs(y - y0) > 8) y0 = y;
      });
    }, { passive: true });
  })();
  var panel = document.createElement("div");
  panel.id = "mnav";
  panel.className = "mnav";
  panel.hidden = true;
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "true");
  panel.setAttribute("aria-label", "전체 메뉴");
  panel.innerHTML =
    '<div class="mnav__sheet">' +
      '<div class="mnav__top"><span class="mnav__brand font-serif">Yubin Kim</span><button type="button" class="mnav__close" aria-label="메뉴 닫기">닫기</button></div>' +
      '<nav aria-label="전체 메뉴"><ol class="mnav__list">' +
        LINKS.map(function (l, i) {
          return '<li><a href="' + l[1] + '"' + (current === l[0] ? ' aria-current="page"' : "") + '><span class="mnav__n font-sans">' +
            (i < 9 ? "0" : "") + (i + 1) + "</span>" + l[0] + "</a></li>";
        }).join("") +
      "</ol></nav>" +
      '<div class="mnav__row"><a class="mnav__cv" href="resume.html" lang="fr">Résumé</a>' +
        (onIndex ? '<button type="button" class="mnav__ix" role="switch" aria-checked="true">인트로 <b>켜짐</b><i aria-hidden="true"></i></button>' : "") + "</div>" +
      '<a class="mnav__cta" href="mailto:yubin120866@gmail.com?subject=%5B%EA%B0%95%EC%9D%98%20%EC%9D%98%EB%A2%B0%5D" data-lecture-consult="">강의 의뢰하기</a>' +
    "</div>";
  document.body.appendChild(panel);
  /* 인트로 스위치 — 메인의 window.ykIntro(sections.jsx)와 같은 상태. 다른 페이지에는 두지 않는다 */
  var ixb = panel.querySelector(".mnav__ix");
  function ixSync() { if (!ixb || !window.ykIntro) return; var on = window.ykIntro.pref(); ixb.setAttribute("aria-checked", on ? "true" : "false"); ixb.querySelector("b").textContent = on ? "켜짐" : "꺼짐"; }
  if (ixb) { ixb.addEventListener("click", function () { if (window.ykIntro) { window.ykIntro.setPref(!window.ykIntro.pref()); ixSync(); } }); addEventListener("ix:change", ixSync); setTimeout(ixSync, 0); }

  var lastBtn = null;
  function btns() { return document.querySelectorAll("[data-mnav-toggle]"); }
  function setExpanded(v) { btns().forEach(function (b) { b.setAttribute("aria-expanded", v ? "true" : "false"); }); }
  function focusables() { return panel.querySelectorAll("a[href], button"); }

  function open(btn) {
    lastBtn = btn || null;
    ixSync();
    panel.hidden = false;
    // 다음 프레임에 클래스를 붙여야 전환이 보인다
    requestAnimationFrame(function () { panel.classList.add("on"); });
    document.documentElement.classList.add("mnav-lock");
    setExpanded(true);
    var first = panel.querySelector(".mnav__list a");
    first && first.focus();
  }
  function close(restore) {
    if (panel.hidden) return;
    panel.classList.remove("on");
    panel.hidden = true;
    document.documentElement.classList.remove("mnav-lock");
    setExpanded(false);
    if (restore !== false && lastBtn) lastBtn.focus();
  }

  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-mnav-toggle]");
    if (t) { e.preventDefault(); panel.hidden ? open(t) : close(); return; }
    if (panel.hidden) return;
    if (e.target === panel) { close(); return; }
    var a = e.target.closest && e.target.closest(".mnav a, .mnav__close");
    if (!a) return;
    if (a.classList.contains("mnav__close")) { close(); return; }
    // 링크: 같은 페이지 앵커는 스크롤만, 다른 페이지는 이동. 어느 쪽이든 패널을 먼저 닫는다
    close(false);
  });
  document.addEventListener("keydown", function (e) {
    if (panel.hidden) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key !== "Tab") return;
    var f = focusables(), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  // 화면이 넓어지면(회전 등) 패널을 닫는다 — 데스크톱 메뉴와 겹치지 않게
  var mq = window.matchMedia("(min-width: 1181px)");
  (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(function (m) { if (m.matches) close(false); });
})();
