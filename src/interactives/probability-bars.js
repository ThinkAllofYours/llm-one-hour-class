import gsap from "gsap";

const datasets = {
  r1c5: {
    leftLabel: '"15 + 30 = ?"',
    leftBars: [
      { token: "45", prob: 0.99 },
      { token: "46", prob: 0.005 },
      { token: "75", prob: 0.003 },
      { token: "기타", prob: 0.002 },
    ],
    rightLabel: '"세상은 너무나 ___"',
    rightBars: [
      { token: "아름답다", prob: 0.21 },
      { token: "복잡하다", prob: 0.19 },
      { token: "슬프다", prob: 0.17 },
      { token: "넓다", prob: 0.18 },
      { token: "재밌다", prob: 0.15 },
      { token: "기타", prob: 0.1 },
    ],
    caption: "분포가 한 봉우리면 매번 같은 답, 평평하면 매번 다른 답.",
  },
  r2c4: {
    leftLabel: '"대한민국의 수도 = ___"',
    leftBars: [
      { token: "서울", prob: 0.99 },
      { token: "부산", prob: 0.004 },
      { token: "기타", prob: 0.006 },
    ],
    rightLabel: '"매스플랫의 채점 시스템은 ___"',
    rightBars: [
      { token: "단계별 채점", prob: 0.18 },
      { token: "객관식 + 주관식", prob: 0.16 },
      { token: "AI 채점", prob: 0.14 },
      { token: "교사 검토", prob: 0.13 },
      { token: "사고 모델", prob: 0.12 },
      { token: "기타 가짜 답", prob: 0.27 },
    ],
    caption: "학습 데이터에 적게 나오는 사실은 그럴듯한 평균으로 메꿔진다 = 환각의 씨앗.",
  },
  r4c2: {
    leftLabel: "짧은 프롬프트 — 분포가 집중",
    leftBars: [
      { token: "정답", prob: 0.78 },
      { token: "근접", prob: 0.12 },
      { token: "기타", prob: 0.1 },
    ],
    rightLabel: "잡소리 가득한 긴 프롬프트 — 분포가 흐트러짐",
    rightBars: [
      { token: "정답", prob: 0.22 },
      { token: "잡소리 톤 답", prob: 0.21 },
      { token: "안내사항 톤 답", prob: 0.19 },
      { token: "주제 이탈", prob: 0.18 },
      { token: "기타", prob: 0.2 },
    ],
    caption: "프롬프트 잡음은 다음 토큰 분포를 직접 흔든다.",
  },
};

export function mountProbabilityBars(slotEl, card) {
  const dataset = datasets[card.visual.dataset] || datasets.r1c5;
  const root = document.createElement("div");
  root.className = "iv iv-probability-bars";
  root.innerHTML = `
    <div class="ivpb__grid">
      ${panel(dataset.leftLabel, dataset.leftBars, "left")}
      ${panel(dataset.rightLabel, dataset.rightBars, "right")}
    </div>
    <p class="iv__caption">${dataset.caption}</p>
  `;
  slotEl.appendChild(root);

  const tl = gsap.timeline({ defaults: { ease: "back.out(1.8)" } });
  tl.from(root.querySelectorAll(".ivpb__panel"), {
    y: 24,
    opacity: 0,
    duration: 0.5,
    stagger: 0.12,
    ease: "expo.out",
  })
    .from(
      root.querySelectorAll(".ivpb__bar-fill"),
      {
        scaleX: 0,
        transformOrigin: "left center",
        stagger: { each: 0.05, grid: "auto", from: "start" },
        duration: 0.7,
        ease: "back.out(2)",
      },
      "-=0.3"
    )
    .from(
      root.querySelectorAll(".ivpb__bar-label"),
      { x: -8, opacity: 0, stagger: 0.04, duration: 0.3 },
      "-=0.4"
    )
    .from(
      root.querySelectorAll(".ivpb__bar-prob"),
      {
        textContent: 0,
        snap: { textContent: 1 },
        stagger: 0.04,
        duration: 0.7,
        ease: "power2.out",
      },
      "-=0.6"
    );

  return () => tl.kill();
}

function panel(label, bars, side) {
  const maxProb = Math.max(...bars.map((b) => b.prob));
  return `
    <div class="ivpb__panel ivpb__panel--${side}">
      <header class="ivpb__label">${escape(label)}</header>
      <div class="ivpb__bars">
        ${bars
          .map(
            (b) => `
            <div class="ivpb__bar">
              <span class="ivpb__bar-label">${escape(b.token)}</span>
              <div class="ivpb__bar-track">
                <div class="ivpb__bar-fill ${b === bars[0] ? "is-lead" : ""}"
                     style="width:${(b.prob / maxProb) * 100}%"></div>
              </div>
              <span class="ivpb__bar-prob">${Math.round(b.prob * 100)}</span><span class="ivpb__bar-pct">%</span>
            </div>`
          )
          .join("")}
      </div>
    </div>
  `;
}

function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}
