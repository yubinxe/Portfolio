/* cases-data.js — 법률 실무 사례집(cases.html)의 단일 데이터 원천.
 * 모든 항목은 세 범주 중 하나로 표시한다 — 섞지 않는다.
 *   actual  실제 수행  : 법무법인에서 직접 수행했고 사이트의 기존 기록(career.html · index 이력)과 일치하는 것
 *   demo    공개 시연  : 실무 경험을 바탕으로 이 페이지에서 따로 만든 가상 데이터 시연
 *   future  향후 확장  : 아직 구현하지 않았거나 제안하는 것
 * 성과(result)는 measured(측정) · simulated(시뮬레이션) · qualitative(정성) 로만 적는다. 측정하지 않은 절감률 · 정확도는 쓰지 않는다.
 * 실제 사건 · 고객 · 임직원 · 계약 · 명부 자료는 한 줄도 넣지 않는다. 시연 수치 · 조문 · 사업지는 모두 가상이다. */
(function (root) {
  var KIND = {
    actual: { ko: "실제 수행", en: "In practice" },
    demo: { ko: "공개 시연", en: "Public demo · 가상 데이터" },
    future: { ko: "향후 확장", en: "Planned" },
  };
  var RESULT = { measured: "측정", simulated: "시뮬레이션", qualitative: "정성 평가" };

  /* ---------------------------------------------------------------- 시연 데이터(가상) */
  /* 정비사업 입찰 · 용역 계약 — 가상 28건. 금액 단위 백만 원. 실제 입찰 · 계약이 아니다 */
  var BIDS = (function () {
    var rows = [
      ["재개발", "정비사업전문관리", 1240, 1610], ["재개발", "정비사업전문관리", 860, 1150], ["재개발", "정비사업전문관리", 2310, 2890], ["재개발", "정비사업전문관리", 1520, 4120],
      ["재건축", "정비사업전문관리", 640, 880], ["재건축", "정비사업전문관리", 1980, 2420], ["재건축", "정비사업전문관리", 1130, 1390],
      ["재개발", "설계", 1240, 6350], ["재개발", "설계", 2310, 11800], ["재개발", "설계", 980, 5120], ["재건축", "설계", 640, 3480], ["재건축", "설계", 1980, 9700], ["재건축", "설계", 1450, 2310],
      ["가로주택정비", "설계", 180, 1020], ["가로주택정비", "설계", 240, 1390], ["소규모재건축", "설계", 150, 860],
      ["재개발", "감정평가", 1240, 410], ["재개발", "감정평가", 2310, 760], ["재건축", "감정평가", 1130, 350], ["재건축", "감정평가", 640, 610], ["가로주택정비", "감정평가", 180, 70],
      ["재개발", "측량", 860, 190], ["재개발", "측량", 1520, 330], ["재건축", "측량", 1980, 410], ["가로주택정비", "측량", 240, 60], ["소규모재건축", "측량", 150, 36],
      ["가로주택정비", "정비사업전문관리", 210, 330], ["소규모재건축", "정비사업전문관리", 150, 260],
    ];
    return rows.map(function (r, i) {
      return { id: "B" + String(i + 1).padStart(2, "0"), type: r[0], service: r[1], units: r[2], amount: r[3], site: "가상 사업지 " + String.fromCharCode(65 + (i % 26)) + (i >= 26 ? "2" : "") };
    });
  })();

  /* 법령 · 규제 변화 — 가상 조문. 실제 법령 개정이 아니다(실제 법령 확인은 국가법령정보센터) */
  var LAW_CHANGES = [
    { id: "L1", title: "가상 ○○시 도시정비 조례 제12조(정비계획 입안 제안)", promulgated: "2026. 3. 2", effective: "2026. 9. 1", level: "high", fields: ["정비사업", "인허가"],
      review: "입안 제안 동의 요건이 바뀌었습니다. 진행 중인 사업이 시행일 이전 제안분인지 확인이 필요합니다.",
      before: [["", "토지등소유자의 "], ["del", "2분의 1 이상"], ["", "의 동의를 받아 정비계획의 입안을 제안할 수 있다."]],
      after: [["", "토지등소유자의 "], ["ins", "3분의 2 이상"], ["", "의 동의를 받아 정비계획의 입안을 제안할 수 있다. "], ["ins", "이 경우 동의 철회는 제안서 제출 전까지 할 수 있다."]] },
    { id: "L2", title: "가상 ○○시 건축 조례 제30조(공개공지 확보)", promulgated: "2026. 4. 15", effective: "2026. 10. 15", level: "mid", fields: ["정비사업", "건축"],
      review: "공개공지 면적 산정 기준이 바뀌었습니다. 설계 변경 여부를 설계사와 확인할 사안입니다.",
      before: [["", "대지면적의 "], ["del", "100분의 5"], ["", " 이상의 공개공지를 확보하여야 한다."]],
      after: [["", "대지면적의 "], ["ins", "100분의 7"], ["", " 이상의 공개공지를 확보하여야 한다."]] },
    { id: "L3", title: "가상 ○○구 고시 제2026-41호(정비구역 경계 정정)", promulgated: "2026. 5. 20", effective: "2026. 5. 20", level: "low", fields: ["정비사업"],
      review: "도면 표기 정정입니다. 사업 범위에 영향이 없는지만 확인합니다.",
      before: [["", "정비구역 경계: 지번 "], ["del", "101-3"], ["", " 포함"]],
      after: [["", "정비구역 경계: 지번 "], ["ins", "101-3, 101-4"], ["", " 포함(도면 표기 정정)"]] },
  ];

  /* 공사도급계약 변경 — 가상 조항 */
  var CONTRACT = {
    clauses: [
      { no: "제5조", name: "계약금액", cat: "대금", level: "high",
        before: [["", "총 공사금액은 "], ["del", "금 820억 원"], ["", "(부가가치세 별도)으로 한다."]],
        after: [["", "총 공사금액은 "], ["ins", "금 905억 원"], ["", "(부가가치세 별도)으로 한다."]], basis: "가상 변경계약서 제5조 · 변경 전 계약서 제5조" },
      { no: "제9조", name: "기성금 지급", cat: "지급조건", level: "mid",
        before: [["", "기성금은 "], ["del", "매월"], ["", " 기성 검사 후 "], ["del", "14일"], ["", " 이내에 지급한다."]],
        after: [["", "기성금은 "], ["ins", "분기별"], ["", " 기성 검사 후 "], ["ins", "30일"], ["", " 이내에 지급한다."]], basis: "가상 변경계약서 제9조" },
      { no: "제14조", name: "물가변동", cat: "책임배분", level: "high",
        before: [["", "물가변동에 따른 계약금액 조정은 "], ["del", "관계 법령이 정하는 바에 따른다."]],
        after: [["", "물가변동에 따른 계약금액 조정은 "], ["ins", "착공일로부터 24개월이 지난 뒤 1회에 한하여 협의한다."]], basis: "가상 변경계약서 제14조" },
      { no: "제21조", name: "지체상금", cat: "손해배상", level: "mid",
        before: [["", "지체일수 1일당 계약금액의 "], ["del", "1,000분의 0.5"]],
        after: [["", "지체일수 1일당 계약금액의 "], ["ins", "1,000분의 1"], ["ins", " (상한: 계약금액의 100분의 10)"]], basis: "가상 변경계약서 제21조" },
    ],
    costs: [["골조 공사", 312, 338], ["마감 공사", 248, 271], ["기계 · 전기 설비", 176, 196], ["토목 · 조경", 84, 100]],
  };

  /* 급여명세서 · 고객 메일 처리 — 가상 배치. 실제 임직원 · 고객 정보가 아니다 */
  var BATCH = [
    { id: "P-01", who: "가상 직원 A", email: "a@example.test", amount: "있음", issue: null },
    { id: "P-02", who: "가상 직원 B", email: "b@example.test", amount: "있음", issue: null },
    { id: "P-03", who: "가상 직원 C", email: "", amount: "있음", issue: "nomail" },
    { id: "P-04", who: "가상 직원 D", email: "d@example.test", amount: "없음", issue: "noamount" },
    { id: "P-05", who: "가상 직원 B", email: "b@example.test", amount: "있음", issue: "dup" },
    { id: "P-06", who: "가상 직원 E", email: "e@example.test", amount: "있음", issue: "sendfail" },
    { id: "P-07", who: "가상 직원 F", email: "f@example.test", amount: "있음", issue: null },
    { id: "P-08", who: "가상 직원 G", email: "g@example", amount: "있음", issue: "badmail" },
  ];

  /* ---------------------------------------------------------------- 사례 */
  var CASES = [
    { id: "bid", order: 1, kind: "actual", priority: true,
      ko: "정비사업 비용 데이터 비교 분석", en: "Redevelopment Cost Data Analysis",
      summary: "흩어진 실무 금액 자료를 하나의 비교 기준선으로 모으는 방향의 작업입니다.",
      scope: "실제 수행(법무법인 · 세부 비공개).",
      background: "세부 비공개 — 요청 시 안내합니다.",
      role: [["actual", "세부 비공개"]],
      before: ["세부 비공개"],
      after: ["세부 비공개"],
      pipeline: [["실무", "세부 비공개", "actual"]],
      features: [["actual", "세부 비공개"]],
      demo: "bid",
      results: [["qualitative", "세부 비공개 — 요청 시 안내합니다."]],
      limits: ["세부 비공개"],
      next: ["세부 비공개"]},

    { id: "comp-analysis", order: 2, kind: "actual", priority: true,
      ko: "공익사업 실무 자료 구조화", en: "Public-Project Records Structuring",
      summary: "방대한 실무 자료를 절차와 쟁점으로 구조화한 작업입니다.",
      scope: "실제 수행(법무법인 · 세부 비공개).",
      background: "세부 비공개 — 요청 시 안내합니다.",
      role: [["actual", "세부 비공개"]],
      before: ["세부 비공개"],
      after: ["세부 비공개"],
      features: [["actual", "세부 비공개"]],
      demo: "comp",
      results: [["qualitative", "세부 비공개 — 요청 시 안내합니다."]],
      limits: ["세부 비공개"],
      next: ["세부 비공개"]},

    { id: "transformation", order: 3, kind: "actual",
      ko: "법률회사 AI 전환·업무혁신 사례", en: "Legal AX & Process Innovation",
      summary: "기술을 먼저 고르지 않고, 현업을 관찰해 문제를 정의한 뒤 시스템으로 옮긴 과정입니다.",
      scope: "실제 수행(법무법인 · 세부 비공개).",
      background: "세부 비공개 — 요청 시 안내합니다.",
      role: [["actual", "세부 비공개"]],
      before: ["세부 비공개"],
      after: ["세부 비공개"],
      timeline: [["—", "세부 비공개"]],
      features: [["actual", "세부 비공개"]],
      demo: "timeline",
      results: [["qualitative", "세부 비공개 — 요청 시 안내합니다."]],
      limits: ["세부 비공개"],
      next: ["세부 비공개"]},

    { id: "automation", order: 4, kind: "actual",
      ko: "반복 운영 업무 자동화", en: "Operations Automation",
      summary: "반복되는 사무 절차를 진단해 분류 · 발송 단계를 자동화로 옮기는 방향의 작업입니다.",
      scope: "실제 수행(법무법인 · 세부 비공개).",
      background: "세부 비공개 — 요청 시 안내합니다.",
      role: [["actual", "세부 비공개"]],
      before: ["세부 비공개"],
      after: ["세부 비공개"],
      features: [["actual", "세부 비공개"]],
      demo: "batch",
      results: [["qualitative", "세부 비공개 — 요청 시 안내합니다."]],
      limits: ["세부 비공개"],
      next: ["세부 비공개"]},

    { id: "reg-monitor", order: 5, kind: "actual", system: "ax-reintel",
      ko: "법령 · 규제 변화 검토 체계", en: "Regulatory Change Review",
      summary: "법령 · 고시 변화를 사업 단계별 검토 대기열로 올리는 방향의 작업입니다.",
      scope: "실제 수행(법무법인 · 세부 비공개).",
      background: "세부 비공개 — 요청 시 안내합니다.",
      role: [["actual", "세부 비공개"]],
      before: ["세부 비공개"],
      after: ["세부 비공개"],
      features: [["actual", "세부 비공개"]],
      demo: "law",
      results: [["qualitative", "세부 비공개 — 요청 시 안내합니다."]],
      limits: ["세부 비공개"],
      next: ["세부 비공개"]},

    { id: "assembly", order: 6, kind: "actual", system: "ax-assembly",
      ko: "의결 서류 요건 점검 체계", en: "Resolution Document Review",
      summary: "의결 · 위임 서류를 대조할 때 요건 점검을 먼저 하도록 순서를 바꾼 작업입니다.",
      scope: "실제 수행(법무법인 · 세부 비공개).",
      background: "세부 비공개 — 요청 시 안내합니다.",
      role: [["actual", "세부 비공개"]],
      before: ["세부 비공개"],
      after: ["세부 비공개"],
      features: [["actual", "세부 비공개"]],
      demo: "quorum",
      results: [["qualitative", "세부 비공개 — 요청 시 안내합니다."]],
      limits: ["세부 비공개"],
      next: ["세부 비공개"]},

    { id: "contract", order: 7, kind: "actual", system: "ax-contract",
      ko: "계약 변경 조항 비교 체계", en: "Contract Change Review",
      summary: "계약 변경본을 조항 단위로 비교해 검토 범위를 좁히는 방향의 작업입니다.",
      scope: "실제 수행(법무법인 · 세부 비공개).",
      background: "세부 비공개 — 요청 시 안내합니다.",
      role: [["actual", "세부 비공개"]],
      before: ["세부 비공개"],
      after: ["세부 비공개"],
      features: [["actual", "세부 비공개"]],
      demo: "contract",
      results: [["qualitative", "세부 비공개 — 요청 시 안내합니다."]],
      limits: ["세부 비공개"],
      next: ["세부 비공개"]},

    { id: "quality", order: 8, kind: "demo",
      ko: "법률 AI 품질 검증 및 위험 관리", en: "Legal AI Quality Assurance",
      summary: "법률 AI의 결과를 ‘그럴듯함’이 아니라 근거 · 기준일 · 사람의 검토로 검증하는 방법입니다.",
      scope: "공개 시연(개인 구현) — Trial Brief · 법률 AX 공개 시연에 실제로 적용한 검증 규칙과 자동 테스트입니다. 법무법인 도입 사례가 아닙니다.",
      background: "법률 업무에서 AI 결과의 오류는 비용이 큽니다. 답변의 유창함보다 ‘어디에 근거가 있는가, 언제 기준인가, 누가 확인했는가’가 먼저입니다.",
      role: [["demo", "검증 규칙 설계와 자동 테스트 작성 — Trial Brief 정합성 검수 R1–R8, 법률 AX 공개 시연의 근거 추적"]],
      before: ["AI 요약을 그대로 붙여 넣음", "근거 문서 · 문단을 다시 찾아야 함", "검토자가 무엇을 확인했는지 남지 않음"],
      after: ["결과마다 근거 문서 · 위치(쪽 · 문단)를 붙임", "날짜 · 금액 · 당사자 · 증거번호 불일치를 규칙으로 검출", "승인 후 바뀐 자료는 다시 검토 대상으로"],
      features: [["demo", "정합성 검수 규칙 R1–R8(날짜 · 금액 · 증거 누락 · 기한 · 승인 후 변경 등)"], ["demo", "근거 위치 추적(문서 · 쪽 · 문단)"], ["demo", "역할 권한(작성 · 승인 · 열람)과 감사기록"], ["future", "모델 응답 평가 세트 · 회귀 테스트"]],
      demo: null,
      results: [["measured", "Trial Brief 가상 사건 3건에 넣어 둔 불일치 · 누락 15건을 모두 검출하고, 그 밖의 것은 표시하지 않음(자동 테스트 · 테스트 자료 기준)."], ["qualitative", "실제 사건 데이터로 측정한 정확도는 없습니다."]],
      limits: ["테스트 자료 기준의 검출이며 실제 사건의 정확도를 뜻하지 않습니다.", "규칙 기반 — 규칙 밖의 오류는 사람이 봐야 합니다."],
      next: ["실패 사례 수집 → 규칙 · 테스트 추가", "검토자 확인 항목 표준화"],
      links: [["Trial Brief 열기", "trial-brief.html"], ["법률 AX 공개 시연", "legal-ax.html"]] },
  ];

  var api = { KIND: KIND, RESULT: RESULT, CASES: CASES, BIDS: BIDS, LAW_CHANGES: LAW_CHANGES, CONTRACT: CONTRACT, BATCH: BATCH, ASOF: "2026. 11. 13" };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.CASES_DATA = api;
})(typeof window !== "undefined" ? window : globalThis);
