import gsap from "gsap";

const STEPS = [
  "23 × 47 = ?",
  "23 × 7 = 161",
  "23 × 40 = 920",
  "161 + 920 = 1081",
  "정답: 1081 ✓",
];

export function mountSandboxReasoning(slotEl) {
  const root = document.createElement("div");
  root.className = "iv iv-sandbox";
  root.innerHTML = `
    <div class="ivsr__row">
      <div class="ivsr__student ivsr__student--mental">
        <svg viewBox="0 0 120 140" class="ivsr__svg">
          <circle cx="60" cy="50" r="26" class="ivsr__head" />
          <rect x="40" y="80" width="40" height="40" rx="4" class="ivsr__body" />
          <text x="84" y="34" class="ivsr__q" data-q>?</text>
        </svg>
        <div class="ivsr__label">암산만 한 학생</div>
        <div class="ivsr__answer ivsr__answer--wrong">23 × 47 ≈ 1000 (?)</div>
      </div>

      <div class="ivsr__divider">vs</div>

      <div class="ivsr__student ivsr__student--paper">
        <svg viewBox="0 0 140 140" class="ivsr__svg">
          <circle cx="60" cy="40" r="22" class="ivsr__head ivsr__head--happy" />
          <rect x="40" y="68" width="40" height="34" rx="4" class="ivsr__body" />
          <rect x="84" y="60" width="48" height="60" rx="3" class="ivsr__paper" />
        </svg>
        <div class="ivsr__label">종이 받은 학생 (사고 모델)</div>
        <ol class="ivsr__steps" data-steps></ol>
      </div>
    </div>
    <p class="iv__caption">사고 모델 = 자기에게 풀이 토큰을 길게 쓴 뒤 답한다. 23×47도 종이가 있어야 정확해진다.</p>
  `;
  slotEl.appendChild(root);

  const stepsEl = root.querySelector("[data-steps]");
  STEPS.forEach((line) => {
    const li = document.createElement("li");
    li.className = "ivsr__step";
    li.textContent = line;
    stepsEl.appendChild(li);
  });

  const tl = gsap.timeline();
  tl.to(root.querySelector("[data-q]"), {
    keyframes: [
      { opacity: 0.3, scale: 0.9, duration: 0.3 },
      { opacity: 1, scale: 1.15, duration: 0.3 },
    ],
    transformOrigin: "center",
    repeat: -1,
    ease: "sine.inOut",
  });
  tl.from(
    root.querySelectorAll(".ivsr__student"),
    { y: 20, opacity: 0, stagger: 0.2, duration: 0.5, ease: "expo.out" },
    0
  );
  tl.from(
    root.querySelectorAll(".ivsr__step"),
    {
      x: -16,
      opacity: 0,
      stagger: 0.35,
      duration: 0.4,
      ease: "expo.out",
    },
    0.4
  );
  tl.to(
    root.querySelector(".ivsr__step:last-child"),
    {
      color: "var(--accent-4)",
      textShadow: "0 0 14px rgba(93,255,176,0.6)",
      duration: 0.5,
    },
    ">"
  );

  return () => tl.kill();
}
