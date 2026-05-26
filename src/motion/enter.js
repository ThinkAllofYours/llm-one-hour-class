import gsap from "gsap";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

export function playEnterAnimation() {
  if (reducedMotion) {
    gsap.from(".card", { opacity: 0, duration: 0.3, stagger: 0.01 });
    return;
  }

  // 헤더 등장
  gsap.from(".grid-title", {
    y: -24,
    opacity: 0,
    duration: 0.7,
    ease: "expo.out",
  });
  gsap.from(".grid-sub", {
    y: -14,
    opacity: 0,
    duration: 0.6,
    ease: "expo.out",
    delay: 0.1,
  });
  gsap.from(".grid-footer", {
    y: 14,
    opacity: 0,
    duration: 0.6,
    ease: "expo.out",
    delay: 0.3,
  });

  // 25장 대각선 wave
  gsap.from(".card", {
    y: 60,
    opacity: 0,
    scale: 0.82,
    rotateX: -28,
    transformOrigin: "50% 90%",
    duration: 0.85,
    ease: "back.out(1.6)",
    stagger: { each: 0.04, from: "start", grid: [5, 5] },
    delay: 0.05,
    clearProps: "transform",
  });

  // 카드 mini SVG 진입 path-draw 등 — 카드 도착 직후
  gsap.from(".card .mini > *", {
    opacity: 0,
    duration: 0.4,
    stagger: 0.005,
    delay: 0.6,
    ease: "power2.out",
  });
}
