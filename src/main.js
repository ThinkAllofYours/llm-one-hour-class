import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { SplitText } from "gsap/SplitText";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";

import { cards } from "./data/cards.js";
import { renderGrid } from "./components/grid.js";
import { ensureFullscreenEl, attachFullscreenControls } from "./components/fullscreen.js";
import { playEnterAnimation } from "./motion/enter.js";
import { attachHoverBase } from "./motion/hover.js";
import { attachHoverSignature } from "./motion/hover-signatures.js";
import { defineCustomEases } from "./motion/ease.js";
import { state, setActiveCardIndex } from "./state.js";
import { setupKeyboard } from "./keyboard.js";
import { flipToFullscreen, flipToGrid, flipToCard } from "./motion/flip.js";

gsap.registerPlugin(
  Flip,
  DrawSVGPlugin,
  SplitText,
  MotionPathPlugin,
  CustomEase
);

defineCustomEases();

const app = document.querySelector("#app");

/* ── 그리드 렌더 ─────────────────────────────────── */
app.appendChild(renderGrid(cards));
/* ── 풀스크린 컨테이너 미리 마운트 ────────────────── */
app.appendChild(ensureFullscreenEl());
attachFullscreenControls({
  home: () => flipToGrid(),
  prev: () => flipToCard("prev"),
  next: () => flipToCard("next"),
});

/* ── 카드별 모션 부착 ────────────────────────────── */
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const idleBlur = reducedMotion ? "blur(0px)" : "blur(3px)";
document.querySelectorAll(".card").forEach((cardEl) => {
  const id = cardEl.dataset.cardId;
  gsap.set(cardEl, { filter: idleBlur });
  attachHoverBase(cardEl);
  attachHoverSignature(cardEl, id);
  cardEl.addEventListener("click", () => {
    const idx = Number(cardEl.dataset.index);
    setActiveCardIndex(idx);
    flipToFullscreen(cardEl);
  });
});

/* ── 페이지 로드 stagger 등장 ─────────────────────── */
requestAnimationFrame(() => playEnterAnimation());

/* ── 키보드 전역 핸들러 ───────────────────────────── */
setupKeyboard();

/* ── 초기 focus 카드 ─────────────────────────────── */
setActiveCardIndex(0);

if (import.meta.env.DEV) {
  window.__appState = state;
}
