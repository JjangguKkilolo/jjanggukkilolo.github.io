"use strict";
const $ = (s) => document.querySelector(s);
const command = $("#cmd"),
  screenBox = $("#screen"),
  log = $("#history"),
  choices = $("#options");
const base = "https://github.com/JjangguKkilolo";
const topics = {
  about: [
    "조승진 / Seungjin Jo",
    [
      "AI 개발자 조승진입니다. 경기대학교에서 컴퓨터공학을 전공하고 SKALA 4기에서 AI 서비스를 개발했습니다.",
      "SKALA 팀 프로젝트에서 학자금 납입증명서의 OCR 결과를 보정하고 단가 협상 서비스의 Spring 백엔드를 맡았습니다. 한국동서발전 공모전에서는 풍력발전량을 예측했고 캡스톤디자인에서는 YOLOv8n을 경량화했습니다.",
    ],
    ["projects", "skills", "contact"],
  ],
  education: [
    "학력과 교육",
    [
      "2019.03 ~ 2027.02　경기대학교 컴퓨터공학부 / 2027년 2월 졸업 예정",
      "2026.07 ~ 12　SKALA 4기 / SK AX AI 서비스 개발 과정",
      "2022.12 ~ 2023.11　경기대학교 SW Bootcamp / 제품 불량 판별 프로젝트",
    ],
    ["experience", "resume"],
  ],
  skills: [
    "어떤 기술을 사용했나요?",
    [
      "Python과 PaddleOCR로 증빙 표에서 금액과 학기를 찾았습니다.",
      "Spring과 FastAPI 사이의 요청과 응답을 OpenAPI로 정리하고 MCP를 연동했습니다.",
      "풍력발전량 예측에는 LSTM을 썼고 인원 계수 실험에서는 YOLOv8n의 추론 시간과 정밀도를 비교했습니다.",
    ],
    ["gyubee", "negopilot", "windwise", "yolov8"],
  ],
  projects: [
    "대표 프로젝트 4개",
    ["프로젝트 이름을 누르면 제가 맡은 일과 결과를 볼 수 있습니다."],
    ["gyubee", "negopilot", "windwise", "yolov8", "more"],
  ],
  gyubee: [
    "규비 / 복리후생 증빙 검수",
    [
      "2026.11 ~ 12　Python / PaddleOCR-VL / PP-OCRv5",
      "두 학기 수업료는 372만 원으로 같았지만 장학금이 달라 실제 납부액은 252만 원과 272만 원이었습니다. OCR이 빠뜨린 금액을 복원할 때 표의 행과 열을 따라가며 학기와 항목명을 찾았습니다.",
      "가상 증명서 100건에서 학기가 적힌 항목 219개를 평가했습니다. 학기와 항목명, 금액이 모두 일치한 비율은 OCR 표에서 80.8%, 규정 검수 결과에서 67.6%였습니다. 검수 결과에는 학기가 별도 목록에 남아 원문과 표를 다시 대조했습니다.",
    ],
    [["사례 자세히 보기", "../navy/projects/gyubee/"], "projects"],
  ],
  negopilot: [
    "NegoPilot / 구매팀 단가 협상 서비스",
    [
      "2026.10　Spring / OpenAPI / FastAPI / MCP",
      "구매팀이 지역별로 협력사를 찾고 재무 정보를 이어서 물을 수 있게 Spring과 에이전트를 연결했습니다. 공정이 여러 개여도 같은 업체는 한 곳으로 셉니다.",
      "협상안을 확정할 때 에이전트가 인사말을 다시 써서 화면과 PDF의 문장이 달랐습니다. 재검사에서 새 문장을 먼저 보여 주고 담당자가 다시 확정한 뒤에만 파일을 만들도록 고쳤습니다.",
      "협상안은 버전별로 저장했습니다. 메일을 보낸 직후 응답이 끊기면 중복 발송을 막기 위해 발송 기록부터 확인했습니다.",
    ],
    [
      ["사례 자세히 보기", "../navy/projects/negopilot/"],
      ["협력사 검색", "https://github.com/NegoPilot/NegoPilot/pull/47"],
      ["협상안 저장", "https://github.com/NegoPilot/NegoPilot/pull/280"],
      ["메일 발송", "https://github.com/NegoPilot/NegoPilot/pull/283"],
      "projects",
    ],
  ],
  windwise: [
    "WindWise / 풍력발전량 예측",
    [
      "2024.09 ~ 11　Python / LSTM / Bayesian Optimization",
      "팀원이 날씨가 가장 비슷했던 때의 발전량을 그대로 썼는데 제가 처음 고른 모델보다 정확했습니다. 이 방법을 기준으로 모델을 추리고 LSTM을 튜닝해 팀의 예측 오차(NMAE)를 22%에서 18%로 줄였습니다.",
      "공모전에 제출한 LSTM을 경주의 2022년 자료로 다시 평가한 결과 NMAE는 17.53%였습니다.",
      "공모전 후에는 경주 자료로 LSTM을 다섯 번씩 학습했습니다. 평균 검증 오차는 기상 변수 7개를 그대로 썼을 때 13.64%, 주성분 3개로 줄였을 때 14.36%였습니다.",
    ],
    [["실험 과정", "../navy/projects/windwise/"], "projects"],
  ],
  yolov8: [
    "YOLOv8 / 인원 계수 모델 경량화",
    [
      "2024년 1학기　YOLOv8n / INT8 / Pruning",
      "INT8 양자화에 10% 가지치기를 추가했을 때 추론 시간은 151.7ms에서 62.6ms로 줄었습니다. 논문 표에서 가장 빠른 조합이었지만 mAP50-95도 0.448에서 0.315로 떨어졌습니다.",
      "팀원이 양자화 없이 10%만 가지치기했을 때도 mAP50-95는 0.315였습니다. 5%만 가지치기한 모델의 추론 시간은 66.7ms였고 정밀도는 기본 모델과 같은 0.446이었습니다. 저는 두 INT8 실험을 마치고 논문 초안 전체를 작성했습니다. 최종 논문에는 공동저자로 참여했습니다.",
    ],
    [
      ["실험 결과", "../navy/projects/yolov8/"],
      ["논문", "https://www.dbpia.co.kr/journal/articleDetail?nodeId=NODE11825688"],
      "projects",
    ],
  ],
  more: [
    "다른 프로젝트",
    [
      "지수 상승 확률 예측과 고객 문의 검토를 진행했고 PlanPick의 고객 화면을 API에 연결했습니다. 게임 공략 서비스와 성장 코치도 기획하고 음악 연습 기록 앱의 동작을 확인했습니다.",
    ],
    [
      ["로북", base + "/robuk-mini-project"],
      ["로아 성장 코치", base + "/lostark-growth-coach"],
      ["mymelody", base + "/mymelody"],
      "projects",
    ],
  ],
  experience: [
    "활동과 자격",
    [
      "2026년　SKALA 4기에서 규비와 NegoPilot 개발",
      "2024년　BDA 한국동서발전 공모전 팀장 / 한국정보기술학회 하계종합학술대회 논문 공동저자",
      "자격증　빅데이터분석기사 / 정보처리기사 / SQLD / ADsP / CSTS Foundation Level / 한국사능력검정시험 2급",
      "지게차운전기능사 / 굴착기운전기능사 / 초경량비행장치 조종자 (드론 1종)",
    ],
    ["education", "projects", "resume"],
  ],
  resume: [
    "이력서",
    ["학력과 교육 이력 및 프로젝트별 기여 내용을 정리했습니다."],
    [
      ["웹 이력서", "../sky/resume.html"],
      ["PDF", "../sky/resume.pdf"],
      ["Word", "../sky/resume.docx"],
    ],
  ],
  contact: [
    "연락처",
    ["seungjin001115@gmail.com"],
    [
      ["메일 보내기", "mailto:seungjin001115@gmail.com"],
      ["GitHub", base],
    ],
  ],
  help: [
    "명령어 안내",
    [
      "/ 없이도 입력할 수 있습니다. 예를 들어 “규비에서 뭘 했어?” 또는 “기술”을 입력해 보세요. 등록된 주제에 맞춰 준비한 답변을 보여드립니다.",
    ],
    ["about", "education", "skills", "projects", "experience", "contact", "resume", "theme", "clear"],
  ],
};
const labels = {
  gyubee: "규비",
  negopilot: "NegoPilot",
  windwise: "WindWise",
  yolov8: "YOLOv8",
  more: "다른 프로젝트",
};
const aliases = {
  clear: ["기록지우기", "지우기", "초기화", "cls"],
  theme: ["테마", "다크모드", "라이트모드"],
  help: ["도움말", "명령어", "사용법", "?"],
  gyubee: ["규비", "큐비", "증빙", "ocr", "학자금"],
  negopilot: ["네고", "구매", "협상"],
  windwise: ["풍력", "풍속", "윈드와이즈", "lstm"],
  yolov8: ["yolo", "경량화", "논문", "인원계수"],
  resume: ["이력서", "cv", "pdf"],
  contact: ["연락처", "이메일", "메일", "email", "github", "깃허브", "연락", "contact"],
  skills: ["기술", "스택", "skill", "스킬", "언어"],
  education: ["학력", "교육", "대학교", "대학", "학교", "skala"],
  experience: ["경력", "경험", "자격증", "활동", "자격", "수상"],
  projects: ["프로젝트", "포트폴리오", "project", "작업", "만든것"],
  more: ["기타", "다른프로젝트"],
  about: ["안녕", "자기소개", "소개", "누구", "whoami", "조승진", "hello", "hi"],
};
const keys = [...Object.keys(topics), "clear", "theme"],
  entries = [];
let index = 0;
function identify(s) {
  let q = s.toLowerCase().replace(/^\//, "").replace(/\s/g, "");
  return keys.includes(q)
    ? q
    : Object.keys(aliases).find((k) => aliases[k].includes(q)) ||
        Object.keys(aliases).find((k) => [k, ...aliases[k]].some((a) => a !== "?" && a.length > 1 && q.includes(a)));
}
function node(tag, txt, root, cls) {
  const n = document.createElement(tag);
  n.textContent = txt;
  if (cls) n.className = cls;
  root.append(n);
  return n;
}
function chip(k, root) {
  const b = node("button", labels[k] || "/" + k, root);
  b.dataset.key = k;
  return b;
}
function toggle() {
  const day = document.body.classList.toggle("light");
  $("#theme").textContent = day ? "☾  Dark mode" : "☼  Light mode";
}
function reset() {
  command.value = "";
  choices.hidden = true;
  index = entries.length;
}
function send(s) {
  s = s.trim();
  if (!s) return;
  const k = identify(s);
  entries.push(s);
  reset();
  if (k === "clear") {
    entries.length = 0;
    index = 0;
    log.replaceChildren();
    screenBox.scrollTop = 0;
    return;
  }
  if (k === "theme") {
    toggle();
    return;
  }
  const [title, ps, links] = topics[k] || [
    "아직 준비하지 못한 질문입니다.",
    ["아래 주제 중 하나를 선택해 주세요."],
    ["projects", "about", "skills", "help"],
  ];
  const block = node("article", "", log, "reply");
  node("p", "❯ " + s, block, "query");
  node("h3", "✳ " + title, block);
  ps.forEach((t) => node("p", t, block));
  for (const it of links) {
    if (Array.isArray(it)) {
      let a = node("a", it[0] + " ↗", block);
      a.href = it[1];
      if (!it[1].startsWith("mailto")) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
    } else chip(it, block);
  }
  screenBox.scrollTop = screenBox.scrollHeight;
  if (matchMedia("(pointer:fine)").matches) command.focus({ preventScroll: true });
  else command.blur();
}
document.addEventListener("click", (e) => {
  let el = e.target.closest("[data-key]");
  if (el) send("/" + el.dataset.key);
  else if (!e.target.closest("form")) choices.hidden = true;
});
$("#theme").onclick = toggle;
$("form").onsubmit = (e) => {
  e.preventDefault();
  send(command.value);
};
function matches() {
  let q = command.value.trim().toLowerCase();
  return q ? keys.filter((k) => ("/" + k).startsWith(q) || k.startsWith(q)) : [];
}
command.oninput = () => {
  choices.replaceChildren();
  const m = matches();
  choices.hidden = !m.length || !command.value.startsWith("/");
  m.forEach((k) => chip(k, choices));
};
command.onkeydown = (e) => {
  if (e.isComposing) return;
  if (e.key === "Escape") {
    reset();
    return;
  }
  if (e.key === "Tab" && !e.shiftKey && matches().length && command.value !== "/" + matches()[0]) {
    e.preventDefault();
    command.value = "/" + matches()[0];
    choices.hidden = true;
  }
  if (["ArrowUp", "ArrowDown"].includes(e.key)) {
    e.preventDefault();
    index = Math.min(entries.length, Math.max(0, index + (e.key === "ArrowUp" ? -1 : 1)));
    command.value = entries[index] || "";
    choices.hidden = true;
  }
};
function size() {
  $("#size").textContent = Math.round(screenBox.clientWidth / 9) + "×" + Math.round(screenBox.clientHeight / 20);
}
size();
window.addEventListener("resize", size);
if (matchMedia("(pointer:fine)").matches) command.focus({ preventScroll: true });
