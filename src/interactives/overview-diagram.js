import gsap from "gsap";

const PRINCIPLES = ["다음 토큰", "토큰", "사전학습", "RLHF"];
const LIMITS = ["잡음", "길이", "환각"];
const SOLUTIONS = ["long context", "RAG", "사고 모델", "agent"];

export function mountOverviewDiagram(slotEl) {
  const root = document.createElement("div");
  root.className = "iv iv-overview";
  root.innerHTML = `
    <div class="ivov__step-bar">
      <span data-step="1" class="ivov__step is-active">1 · 원리 4</span>
      <span data-step="2" class="ivov__step">2 · 한계 3</span>
      <span data-step="3" class="ivov__step">3 · 해결책 4</span>
    </div>
    <svg class="ivov__svg" viewBox="0 0 800 360" preserveAspectRatio="xMidYMid meet">
      <g class="ivov__row" data-row="principles">
        ${PRINCIPLES.map(
          (p, i) => `
          <g class="ivov__node ivov__node--principle" data-i="${i}" transform="translate(${
            80 + i * 180
          } 60)">
            <rect width="140" height="56" rx="10" />
            <text x="70" y="34" text-anchor="middle">${p}</text>
          </g>
        `
        ).join("")}
      </g>

      <g class="ivov__arrows" data-arrows="p-to-l">
        <path d="M150 116 Q 200 180 200 200" />
        <path d="M330 116 Q 360 180 360 200" />
        <path d="M510 116 Q 480 180 480 200" />
      </g>

      <g class="ivov__row" data-row="limits">
        ${LIMITS.map(
          (p, i) => `
          <g class="ivov__node ivov__node--limit" data-i="${i}" transform="translate(${
            140 + i * 200
          } 200)">
            <rect width="120" height="50" rx="10" />
            <text x="60" y="30" text-anchor="middle">${p}</text>
          </g>
        `
        ).join("")}
      </g>

      <g class="ivov__arrows" data-arrows="l-to-s">
        <path d="M200 250 Q 140 290 100 300" />
        <path d="M360 250 Q 320 290 290 300" />
        <path d="M480 250 Q 520 290 540 300" />
        <path d="M540 250 Q 640 290 720 300" />
      </g>

      <g class="ivov__row" data-row="solutions">
        ${SOLUTIONS.map(
          (p, i) => `
          <g class="ivov__node ivov__node--solution" data-i="${i}" transform="translate(${
            40 + i * 180
          } 300)">
            <rect width="160" height="52" rx="10" />
            <text x="80" y="32" text-anchor="middle">${p}</text>
          </g>
        `
        ).join("")}
      </g>
    </svg>
    <p class="iv__caption">한 장으로 끝. 원리 4 → 한계 3 → 해결책 4. 핵심 메시지: <em>context를 충분히 줘라.</em></p>
  `;
  slotEl.appendChild(root);

  // 초기 상태: 모두 dim
  gsap.set(root.querySelectorAll(".ivov__node"), { opacity: 0.15 });
  gsap.set(root.querySelectorAll(".ivov__arrows path"), { opacity: 0 });

  const steps = [
    () => {
      // step 1: principles
      gsap.to(root.querySelectorAll('[data-row="principles"] .ivov__node'), {
        opacity: 1,
        stagger: 0.18,
        duration: 0.45,
        ease: "back.out(2)",
      });
    },
    () => {
      // step 2: arrows p-to-l + limits
      gsap.to(root.querySelectorAll('[data-arrows="p-to-l"] path'), {
        opacity: 1,
        drawSVG: "100%",
        stagger: 0.15,
        duration: 0.5,
        ease: "power2.out",
      });
      gsap.to(root.querySelectorAll('[data-row="limits"] .ivov__node'), {
        opacity: 1,
        stagger: 0.18,
        duration: 0.45,
        ease: "back.out(2)",
        delay: 0.2,
      });
    },
    () => {
      // step 3: arrows l-to-s + solutions
      gsap.to(root.querySelectorAll('[data-arrows="l-to-s"] path'), {
        opacity: 1,
        drawSVG: "100%",
        stagger: 0.1,
        duration: 0.5,
        ease: "power2.out",
      });
      gsap.to(root.querySelectorAll('[data-row="solutions"] .ivov__node'), {
        opacity: 1,
        stagger: 0.14,
        duration: 0.45,
        ease: "back.out(2)",
        delay: 0.2,
      });
    },
  ];

  let stepIdx = 0;
  // 초기 step 1 자동 재생
  steps[0]();

  function advance() {
    stepIdx = (stepIdx + 1) % steps.length;
    if (stepIdx === 0) {
      // 다시 dim 리셋
      gsap.set(root.querySelectorAll(".ivov__node"), { opacity: 0.15 });
      gsap.set(root.querySelectorAll(".ivov__arrows path"), { opacity: 0 });
    }
    steps[stepIdx]();
    root.querySelectorAll(".ivov__step").forEach((el, i) => {
      el.classList.toggle("is-active", i === stepIdx);
    });
  }

  document.addEventListener("fullscreen:step", advance);
  return () => {
    document.removeEventListener("fullscreen:step", advance);
  };
}
