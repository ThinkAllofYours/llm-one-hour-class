import gsap from "gsap";

export function mountLostInMiddle(slotEl, card) {
  const root = document.createElement("div");
  root.className = "iv iv-lost";
  root.innerHTML = `
    <div class="ivlm__bar">
      <div class="ivlm__bar-track" data-bar></div>
      <div class="ivlm__bar-labels">
        <span>시작 (잘 보임)</span>
        <span>가운데 (흐려짐)</span>
        <span>끝 (잘 보임)</span>
      </div>
    </div>

    <div class="ivlm__row">
      <svg class="ivlm__u" viewBox="0 0 320 160" preserveAspectRatio="none">
        <line x1="20" y1="140" x2="300" y2="140" class="ivlm__axis" />
        <line x1="20" y1="20"  x2="20"  y2="140" class="ivlm__axis" />
        <text x="160" y="156" text-anchor="middle" class="ivlm__lab">정보 위치 (시작 → 가운데 → 끝)</text>
        <text x="14" y="80" text-anchor="end" class="ivlm__lab ivlm__lab--rot" transform="rotate(-90 14 80)">정확도</text>
        <path d="M30 50 Q 160 160 290 50" class="ivlm__curve" data-curve />
        <circle cx="30"  cy="50"  r="5" class="ivlm__dot" />
        <circle cx="160" cy="135" r="5" class="ivlm__dot ivlm__dot--low" />
        <circle cx="290" cy="50"  r="5" class="ivlm__dot" />
      </svg>

      <div class="ivlm__manual">
        <header class="ivlm__manual-label">매스플랫 매뉴얼 100p</header>
        <div class="ivlm__stack" data-stack></div>
        <p class="ivlm__manual-cap">50p 부근에 묻힌 환불 정책은 모델이 거의 못 본다.</p>
      </div>
    </div>

    <p class="iv__caption">"context window 1M"는 공칭이지 실효가 아니다. 중요한 지시는 맨 앞/뒤로.</p>
  `;
  slotEl.appendChild(root);

  // 100칸 막대
  const bar = root.querySelector("[data-bar]");
  for (let i = 0; i < 100; i++) {
    const tick = document.createElement("span");
    tick.className = "ivlm__tick";
    if (i < 10 || i >= 90) tick.classList.add("is-bright");
    else if (i >= 45 && i <= 55) tick.classList.add("is-target");
    else tick.classList.add("is-dim");
    bar.appendChild(tick);
  }

  // 매뉴얼 스택 100p 시각화
  const stack = root.querySelector("[data-stack]");
  for (let i = 0; i < 20; i++) {
    const page = document.createElement("span");
    page.className = "ivlm__page";
    if (i === 10) page.classList.add("is-mark");
    stack.appendChild(page);
  }

  const tl = gsap.timeline();
  tl.from(root.querySelectorAll(".ivlm__tick"), {
    scaleY: 0,
    transformOrigin: "bottom",
    stagger: { each: 0.005, from: "edges" },
    duration: 0.4,
    ease: "back.out(2)",
  })
    .from(
      root.querySelector("[data-curve]"),
      { drawSVG: "0%", duration: 0.9, ease: "power2.inOut" },
      "-=0.3"
    )
    .from(
      root.querySelectorAll(".ivlm__dot"),
      { scale: 0, transformOrigin: "center", stagger: 0.15, duration: 0.3, ease: "back.out(2)" },
      "-=0.4"
    )
    .from(
      root.querySelectorAll(".ivlm__page"),
      { x: -10, opacity: 0, stagger: 0.02, duration: 0.25 },
      "-=0.6"
    )
    .to(
      root.querySelector(".ivlm__page.is-mark"),
      {
        keyframes: [
          { backgroundColor: "var(--danger)", boxShadow: "0 0 12px var(--danger)", duration: 0.4 },
          { backgroundColor: "rgba(255,71,87,0.3)", boxShadow: "0 0 0 transparent", duration: 0.6 },
        ],
        repeat: -1,
      },
      ">"
    );

  return () => tl.kill();
}
