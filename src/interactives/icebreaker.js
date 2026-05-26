import gsap from "gsap";

const STEPS = [
  {
    title: "맥도날드에서",
    blankWidth: 240,
    floats: ["햄버거", "감자튀김", "오늘", "가게", "콜라", "데이트"],
  },
  {
    title: "점심클래스는",
    blankWidth: 240,
    floats: ["재밌다", "유익하다", "짧다", "처음이다", "기대된다", "배고프다"],
  },
];

export function mountIcebreaker(slotEl) {
  const root = document.createElement("div");
  root.className = "iv iv-icebreaker";
  root.innerHTML = `
    <div class="ivib__step-bar">
      <span data-step="1" class="ivib__step is-active">1 / 2 · 맥도날드에서</span>
      <span data-step="2" class="ivib__step">2 / 2 · 점심클래스는</span>
    </div>

    <div class="ivib__stage" data-stage>
      <div class="ivib__line">
        <span class="ivib__phrase" data-phrase></span>
        <span class="ivib__blank" data-blank>
          <span class="ivib__cursor" data-cursor>_</span>
        </span>
      </div>
      <div class="ivib__floats" data-floats aria-hidden="true"></div>
    </div>

    <div class="ivib__controls">
      <button class="ivib__next" type="button" data-next>다음 →</button>
    </div>

    <p class="iv__caption">머리에 처음 떠오르는 단어 하나만.</p>
  `;
  slotEl.appendChild(root);

  const phraseEl = root.querySelector("[data-phrase]");
  const blankEl = root.querySelector("[data-blank]");
  const floatsEl = root.querySelector("[data-floats]");
  const nextBtn = root.querySelector("[data-next]");
  const stepEls = root.querySelectorAll(".ivib__step");

  let stepIdx = 0;

  function pickScatterPosition() {
    // 중앙 phrase/blank 영역(가로 22~78%, 세로 38~62%)은 피해서
    // 카드 전체에 흩뿌린다.
    for (let i = 0; i < 12; i++) {
      const x = Math.random() * 88 + 6; // 6..94
      const y = Math.random() * 86 + 7; // 7..93
      const inCenterBand = x > 22 && x < 78 && y > 38 && y < 62;
      if (!inCenterBand) return { x, y };
    }
    // fallback: 상/하단 어느 쪽으로 밀어내기
    return {
      x: Math.random() * 88 + 6,
      y: Math.random() < 0.5 ? Math.random() * 30 + 6 : Math.random() * 30 + 64,
    };
  }

  function renderStep(i) {
    const s = STEPS[i];
    phraseEl.textContent = s.title;
    blankEl.style.minWidth = `${s.blankWidth}px`;
    floatsEl.replaceChildren();
    s.floats.forEach((w) => {
      const el = document.createElement("span");
      el.className = "ivib__float";
      el.textContent = w;
      const angle = (Math.random() - 0.5) * 16;
      const { x, y } = pickScatterPosition();
      el.style.setProperty("--x", `${x}%`);
      el.style.setProperty("--y", `${y}%`);
      el.style.setProperty("--rot", `${angle}deg`);
      floatsEl.appendChild(el);
    });

    stepEls.forEach((el, k) => el.classList.toggle("is-active", k === i));
    if (i === STEPS.length - 1) {
      nextBtn.classList.add("is-final");
      nextBtn.textContent = "처음으로 ↺";
    } else {
      nextBtn.classList.remove("is-final");
      nextBtn.textContent = "다음 →";
    }

    // 진입 모션
    gsap.from(phraseEl, {
      y: 30,
      opacity: 0,
      duration: 0.55,
      ease: "expo.out",
    });
    gsap.from(blankEl, {
      scaleX: 0,
      transformOrigin: "left center",
      duration: 0.55,
      delay: 0.15,
      ease: "expo.out",
    });
    gsap.from(floatsEl.children, {
      scale: 0.4,
      opacity: 0,
      stagger: { each: 0.06, from: "random" },
      duration: 0.65,
      delay: 0.35,
      ease: "back.out(2)",
    });
  }

  function blinkCursor() {
    const cur = root.querySelector("[data-cursor]");
    if (!cur) return null;
    return gsap.to(cur, {
      opacity: 0,
      duration: 0.45,
      repeat: -1,
      yoyo: true,
      ease: "steps(1)",
    });
  }

  function advance() {
    stepIdx = (stepIdx + 1) % STEPS.length;
    renderStep(stepIdx);
  }

  renderStep(0);
  const cursorTween = blinkCursor();
  nextBtn.addEventListener("click", advance);
  document.addEventListener("fullscreen:step", advance);

  return () => {
    cursorTween?.kill();
    document.removeEventListener("fullscreen:step", advance);
  };
}
