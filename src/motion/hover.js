import gsap from "gsap";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * 모든 카드에 부착되는 공통 hover 베이스 모션.
 * 카드 본체 scale/y/rotateY + light sweep + 헤드라인 미세 이동.
 */
export function attachHoverBase(cardEl) {
  const shine = cardEl.querySelector(".card__shine");
  const title = cardEl.querySelector(".card__title");
  const sub = cardEl.querySelector(".card__sub");
  const star = cardEl.querySelector(".card__star");

  const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });

  if (reducedMotion) {
    tl.to(cardEl, {
      filter: "blur(0px)",
      scale: 1.02,
      duration: 0.2,
      ease: "power2.out",
    });
  } else {
    // 1) 짧고 강한 "번쩍": blur가 0으로 풀리며 brightness가 잠깐 튀어오름
    tl.to(
      cardEl,
      {
        filter: "blur(0px) brightness(1.45)",
        duration: 0.12,
        ease: "expo.out",
      },
      0
    );
    tl.to(
      cardEl,
      {
        filter: "blur(0px) brightness(1)",
        duration: 0.28,
        ease: "power2.out",
      },
      0.12
    );
    // 2) 본체는 살짝 떠오르고 커지기만 (회전 없음)
    tl.to(
      cardEl,
      {
        scale: 1.05,
        y: -8,
        boxShadow: "0 18px 50px rgba(245,163,0,0.28)",
        duration: 0.34,
        ease: "back.out(2)",
      },
      0
    );
    if (title) {
      tl.to(title, { y: -3, color: "var(--accent)", duration: 0.25 }, 0);
    }
    if (sub) {
      tl.to(sub, { y: -2, duration: 0.25 }, 0);
    }
    if (star) {
      tl.to(star, { rotate: 360, scale: 1.3, duration: 0.5, ease: "back.out(2)" }, 0);
    }
    if (shine) {
      tl.fromTo(
        shine,
        { x: "-100%", opacity: 0 },
        { x: "100%", opacity: 1, duration: 0.55, ease: "power2.inOut" },
        0
      );
    }
  }

  const playFwd = () => tl.play();
  const playBack = () => tl.reverse();
  cardEl.addEventListener("mouseenter", playFwd);
  cardEl.addEventListener("mouseleave", playBack);
  cardEl.addEventListener("focus", playFwd);
  cardEl.addEventListener("blur", playBack);
  return tl;
}
