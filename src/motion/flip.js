import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import {
  ensureFullscreenEl,
  renderFullscreen,
  activateFullscreen,
  deactivateFullscreen,
} from "../components/fullscreen.js";
import { cards } from "../data/cards.js";
import { state, setActiveCardIndex, setMode } from "../state.js";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lastActiveCardEl = null;
let activeTitleSplit = null;

function revertTitleSplit() {
  if (activeTitleSplit) {
    try {
      activeTitleSplit.revert();
    } catch (e) {}
    activeTitleSplit = null;
  }
}

function splitTitle(titleEl, vars) {
  revertTitleSplit();
  if (!titleEl) return null;
  try {
    activeTitleSplit = new SplitText(titleEl, { type: "chars" });
    gsap.from(activeTitleSplit.chars, vars);
    return activeTitleSplit;
  } catch (e) {
    activeTitleSplit = null;
    return null;
  }
}

/* ── 그리드 → 풀스크린 ───────────────────────── */
export function flipToFullscreen(cardEl) {
  const card = cards[Number(cardEl.dataset.index)];
  lastActiveCardEl = cardEl;

  // 풀스크린 컨텐츠 미리 렌더 (display:none 상태)
  const fsEl = renderFullscreen(card);

  // 다른 카드 push-back
  const others = document.querySelectorAll(".card:not(.is-flipped)");
  if (!reducedMotion) {
    gsap.to(others, {
      opacity: 0.12,
      scale: 0.92,
      filter: "blur(6px)",
      duration: 0.45,
      ease: "power3.out",
      overwrite: "auto",
    });
  } else {
    gsap.to(others, { opacity: 0.12, duration: 0.2, overwrite: "auto" });
  }

  cardEl.classList.add("is-flipped");

  // Flip 실제 전환: 카드의 시각적 영역을 풀스크린 컨테이너 안 메인 슬롯 자리로 보냄
  const fsTarget = fsEl.querySelector(".fullscreen__main");
  const fsBox = fsTarget.getBoundingClientRect();
  const cardBox = cardEl.getBoundingClientRect();

  activateFullscreen();
  // Flip-like: 카드를 절대 위치로 띄워 풀스크린 메인 슬롯 위에 덮는 트윈
  const dx = fsBox.left + fsBox.width / 2 - (cardBox.left + cardBox.width / 2);
  const dy = fsBox.top + fsBox.height / 2 - (cardBox.top + cardBox.height / 2);
  const sx = fsBox.width / cardBox.width;
  const sy = fsBox.height / cardBox.height;
  const scale = Math.min(sx, sy);

  const dup = cardEl.cloneNode(true);
  dup.classList.add("card--ghost");
  dup.style.position = "fixed";
  dup.style.left = `${cardBox.left}px`;
  dup.style.top = `${cardBox.top}px`;
  dup.style.width = `${cardBox.width}px`;
  dup.style.height = `${cardBox.height}px`;
  dup.style.margin = "0";
  dup.style.zIndex = "30";
  dup.style.pointerEvents = "none";
  document.body.appendChild(dup);

  cardEl.style.visibility = "hidden";

  const dur = reducedMotion ? 0.25 : 0.7;
  gsap
    .timeline({
      defaults: { ease: "expo.inOut", duration: dur },
      onComplete: () => {
        dup.remove();
        setMode("fullscreen");
        playFullscreenIntro(fsEl, card);
      },
    })
    .to(dup, {
      x: dx,
      y: dy,
      scale,
      borderRadius: 18,
      boxShadow: "0 30px 80px rgba(0,0,0,0.18), 0 0 0 1px var(--border-strong) inset",
    })
    .to(dup, { opacity: 0, duration: 0.15 }, "-=0.15");
}

/* ── 풀스크린 등장 인트로 ─────────────────────── */
function playFullscreenIntro(fsEl, card) {
  const title = fsEl.querySelector(".fullscreen__title");
  const sub = fsEl.querySelector(".fullscreen__sub");
  const phrase = fsEl.querySelector(".fullscreen__phrase");
  const note = fsEl.querySelector(".fullscreen__note");
  const slot = fsEl.querySelector(".fullscreen__slot");

  if (reducedMotion) {
    gsap.from([title, sub, phrase, note, slot], {
      opacity: 0,
      duration: 0.3,
      stagger: 0.05,
    });
    return;
  }

  gsap.set(title, { opacity: 1 });
  splitTitle(title, {
    y: 36,
    opacity: 0,
    rotateX: -60,
    stagger: 0.025,
    duration: 0.7,
    ease: "back.out(2)",
  });
  gsap.from(sub, { y: 18, opacity: 0, duration: 0.5, delay: 0.25, ease: "expo.out" });
  gsap.from(phrase, {
    y: 18,
    opacity: 0,
    duration: 0.55,
    delay: 0.32,
    ease: "expo.out",
  });
  gsap.from(slot, {
    y: 30,
    opacity: 0,
    duration: 0.65,
    delay: 0.4,
    ease: "expo.out",
  });
  gsap.from(note, {
    x: 30,
    opacity: 0,
    duration: 0.55,
    delay: 0.5,
    ease: "expo.out",
  });
}

/* ── 풀스크린 → 그리드 ───────────────────────── */
export function flipToGrid() {
  const fsEl = ensureFullscreenEl();
  if (!fsEl.classList.contains("is-active")) return;

  const cardEl =
    document.querySelector(
      `.card[data-index="${state.activeCardIndex}"]`
    ) || lastActiveCardEl;
  if (!cardEl) {
    deactivateFullscreen();
    setMode("grid");
    return;
  }

  const fsTarget = fsEl.querySelector(".fullscreen__main");
  const fsBox = fsTarget.getBoundingClientRect();
  const cardBox = cardEl.getBoundingClientRect();
  const dx = fsBox.left + fsBox.width / 2 - (cardBox.left + cardBox.width / 2);
  const dy = fsBox.top + fsBox.height / 2 - (cardBox.top + cardBox.height / 2);
  const sx = fsBox.width / cardBox.width;
  const sy = fsBox.height / cardBox.height;
  const scale = Math.min(sx, sy);

  const dup = cardEl.cloneNode(true);
  dup.style.position = "fixed";
  dup.style.left = `${cardBox.left}px`;
  dup.style.top = `${cardBox.top}px`;
  dup.style.width = `${cardBox.width}px`;
  dup.style.height = `${cardBox.height}px`;
  dup.style.margin = "0";
  dup.style.zIndex = "30";
  dup.style.pointerEvents = "none";
  dup.style.transform = `translate(${dx}px,${dy}px) scale(${scale})`;
  dup.style.opacity = "0";
  document.body.appendChild(dup);

  // 풀스크린 페이드 아웃
  const dur = reducedMotion ? 0.25 : 0.6;
  gsap.to(fsEl.querySelector(".fullscreen__inner"), {
    opacity: 0,
    duration: dur * 0.4,
    ease: "power3.in",
  });

  gsap.to(dup, {
    opacity: 1,
    duration: dur * 0.3,
    ease: "power2.out",
  });

  gsap
    .timeline({
      defaults: { ease: "expo.inOut", duration: dur },
      onComplete: () => {
        dup.remove();
        cardEl.style.visibility = "";
        cardEl.classList.remove("is-flipped");
        revertTitleSplit();
        deactivateFullscreen();
        setMode("grid");
        // 풀스크린 inner opacity 복원 (다음 진입 대비)
        gsap.set(fsEl.querySelector(".fullscreen__inner"), { opacity: 1 });
        // 다른 카드 원위치 + 그리드 idle blur(3px) 복원
        const idleBlur = reducedMotion ? "blur(0px)" : "blur(3px)";
        gsap.to(".card", {
          opacity: 1,
          scale: 1,
          filter: idleBlur,
          duration: 0.5,
          stagger: { each: 0.02, from: state.activeCardIndex },
          ease: "expo.out",
          overwrite: "auto",
        });
      },
    })
    .to(dup, { x: 0, y: 0, scale: 1, borderRadius: 12 });
}

/* ── 풀스크린 내 카드↔카드 ←/→ ───────────────────── */
export function flipToCard(direction) {
  const fsEl = ensureFullscreenEl();
  if (!fsEl.classList.contains("is-active")) return;
  const next = state.activeCardIndex + (direction === "next" ? 1 : -1);
  if (next < 0 || next >= cards.length) return;

  const slot = fsEl.querySelector(".fullscreen__main");
  const dirSign = direction === "next" ? -1 : 1;
  const dur = reducedMotion ? 0.2 : 0.5;

  gsap.to(slot, {
    x: 80 * dirSign,
    rotate: 3 * dirSign,
    filter: "blur(6px)",
    opacity: 0,
    duration: dur * 0.6,
    ease: "power3.in",
    onComplete: () => {
      // SplitText 잔재 정리 후 textContent 갱신
      revertTitleSplit();
      setActiveCardIndex(next);
      renderFullscreen(cards[next]);
      gsap.fromTo(
        slot,
        {
          x: -80 * dirSign,
          rotate: -3 * dirSign,
          filter: "blur(6px)",
          opacity: 0,
          scale: 1.05,
        },
        {
          x: 0,
          rotate: 0,
          filter: "blur(0px)",
          opacity: 1,
          scale: 1,
          duration: dur * 0.9,
          ease: "expo.out",
        }
      );
      // 풀스크린 인트로 (헤드라인 stagger 같은 작은 버전)
      const title = fsEl.querySelector(".fullscreen__title");
      if (title && !reducedMotion) {
        splitTitle(title, {
          y: 20,
          opacity: 0,
          rotateX: -40,
          stagger: 0.02,
          duration: 0.4,
          ease: "back.out(2)",
        });
      }
    },
  });
}
