import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

/** 카드별 hover 모션 lazy 정의 (timeline은 mouseenter 첫 호출 시 생성). */
const factories = {
  /* ───── R1 ───── */
  R1C1: (root) =>
    timeline(root, (tl) => {
      const cursor = root.querySelector('[data-mini="cursor"]');
      const underline = root.querySelector('[data-mini="underline"]');
      tl.fromTo(
        cursor,
        { opacity: 0 },
        { opacity: 1, duration: 0.08, repeat: 6, yoyo: true, ease: "none" },
        0
      ).fromTo(
        underline,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.45, ease: "expo.out" },
        0.1
      );
    }),

  R1C2: (root) =>
    timeline(root, (tl) => {
      const floats = root.querySelectorAll('[data-mini="floating"] text');
      const blank = root.querySelector('[data-mini="blank"]');
      tl.from(floats, {
        y: 8,
        opacity: 0,
        scale: 0.7,
        transformOrigin: "center",
        stagger: 0.06,
        duration: 0.4,
        ease: "back.out(2)",
      }).fromTo(
        blank,
        { stroke: "var(--accent)" },
        { stroke: "var(--accent-3)", duration: 0.25, repeat: 1, yoyo: true },
        0
      );
    }),

  R1C3: (root) =>
    timeline(root, (tl) => {
      const a1 = root.querySelector('[data-mini="a1"]');
      const a2 = root.querySelector('[data-mini="a2"]');
      const model = root.querySelector('[data-mini="model"]');
      tl.from(a1, { drawSVG: "0%", duration: 0.25, ease: "power2.out" })
        .from(a2, { drawSVG: "0%", duration: 0.25, ease: "power2.out" }, "-=0.05")
        .to(
          model,
          { scale: 1.1, transformOrigin: "center", duration: 0.25, ease: "back.out(2)" },
          "-=0.1"
        );
    }),

  R1C4: (root) =>
    timeline(root, (tl) => {
      const toks = root.querySelectorAll('[data-mini="stream"] rect');
      tl.fromTo(
        toks,
        { x: -10, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.25,
          ease: "power3.out",
        }
      );
    }),

  /* ───── R1C5 시그니처 ⭐ ───── */
  R1C5: (root) =>
    timeline(root, (tl) => {
      const leadLeft = root.querySelectorAll(
        '[data-mini="bars-left"] .mini-bar--lead'
      );
      const restLeft = root.querySelectorAll(
        '[data-mini="bars-left"] .mini-bar:not(.mini-bar--lead)'
      );
      const right = root.querySelectorAll('[data-mini="bars-right"] rect');

      tl.from(leadLeft, {
        scaleY: 0,
        transformOrigin: "bottom",
        duration: 0.5,
        ease: "back.out(3)",
      })
        .from(
          restLeft,
          {
            scaleY: 0,
            transformOrigin: "bottom",
            stagger: 0.04,
            duration: 0.3,
            ease: "back.out(2)",
          },
          "-=0.2"
        )
        .from(
          right,
          {
            scaleY: 0,
            transformOrigin: "bottom",
            stagger: { each: 0.05, from: "random" },
            duration: 0.35,
            ease: "back.out(2)",
          },
          "-=0.3"
        )
        .to(
          right,
          {
            keyframes: [
              { fill: "rgba(255,184,0,0.6)", duration: 0.2 },
              { fill: "var(--text-dim)", duration: 0.4 },
            ],
            stagger: { each: 0.06, repeat: -1 },
          },
          ">"
        );
    }),

  /* ───── R2 ───── */
  R2C1: (root) =>
    timeline(root, (tl) => {
      const x1 = root.querySelector('[data-mini="x1"]');
      const x2 = root.querySelector('[data-mini="x2"]');
      const ints = root.querySelectorAll('[data-mini="tokens"] text');
      tl.from(x1, { drawSVG: "0%", duration: 0.3, ease: "power2.out" })
        .from(x2, { drawSVG: "0%", duration: 0.3, ease: "power2.out" }, "-=0.15")
        .from(
          ints,
          {
            textContent: 0,
            duration: 0.5,
            snap: { textContent: 1 },
            stagger: 0.1,
            ease: "power2.out",
          },
          "-=0.2"
        );
    }),

  /* ───── R2C2 시그니처 ⭐ ───── */
  R2C2: (root) =>
    timeline(root, (tl) => {
      const toks = root.querySelectorAll('[data-mini="tokens"] rect');
      tl.from(toks, {
        scaleX: 0,
        transformOrigin: "left center",
        stagger: 0.06,
        duration: 0.35,
        ease: "expo.out",
      }).to(
        toks,
        {
          y: -4,
          stagger: { each: 0.08, repeat: -1, yoyo: true },
          duration: 0.45,
          ease: "sine.inOut",
        },
        ">"
      );
    }),

  R2C3: (root) =>
    timeline(root, (tl) => {
      const flow = root.querySelector('[data-mini="flow"]');
      const dial = root.querySelector('[data-mini="dial"]');
      tl.from(flow, { drawSVG: "0%", duration: 0.4, ease: "power2.out" }).to(
        dial,
        { rotate: 360, transformOrigin: "center", duration: 1.2, ease: "none", repeat: -1 },
        0
      );
    }),

  R2C4: (root) =>
    timeline(root, (tl) => {
      const leadLeft = root.querySelectorAll(
        '[data-mini="bars-left"] .mini-bar--lead'
      );
      const right = root.querySelectorAll('[data-mini="bars-right"] rect');
      tl.from(leadLeft, {
        scaleY: 0,
        transformOrigin: "bottom",
        duration: 0.4,
        ease: "back.out(2)",
      }).from(
        right,
        {
          scaleY: 0,
          transformOrigin: "bottom",
          stagger: { each: 0.05, from: "random" },
          duration: 0.35,
          ease: "back.out(2)",
        },
        "-=0.2"
      );
    }),

  R2C5: (root) =>
    timeline(root, (tl) => {
      const curve = root.querySelector('[data-mini="curve"]');
      const dots = root.querySelectorAll(".mini-dot");
      tl.from(curve, { drawSVG: "0%", duration: 0.6, ease: "power2.out" }).to(
        dots,
        { fill: "var(--accent-2)", stagger: 0.08, duration: 0.2 },
        0
      );
    }),

  /* ───── R3 ───── */
  R3C1: (root) =>
    timeline(root, (tl) => {
      const check = root.querySelector('[data-mini="check"]');
      tl.from(check, { drawSVG: "0%", duration: 0.4, ease: "power2.out" });
    }),

  R3C2: (root) =>
    timeline(root, (tl) => {
      const linesLeft = root.querySelectorAll(".mini-line");
      const accent = root.querySelector(".mini-line--accent");
      tl.from(linesLeft, {
        drawSVG: "0%",
        stagger: 0.08,
        duration: 0.3,
        ease: "none",
      }).from(accent, { drawSVG: "0%", duration: 0.4, ease: "power2.out" });
    }),

  R3C3: (root) =>
    timeline(root, (tl) => {
      const ns = root.querySelectorAll(".mini-node");
      const as = root.querySelectorAll(".mini-arrow");
      tl.from(ns, {
        scale: 0,
        transformOrigin: "center",
        stagger: 0.1,
        duration: 0.3,
        ease: "back.out(2)",
      }).from(
        as,
        { drawSVG: "0%", stagger: 0.1, duration: 0.25, ease: "power2.out" },
        "-=0.15"
      );
    }),

  R3C4: (root) =>
    timeline(root, (tl) => {
      const rows = root.querySelectorAll('[data-mini="rows"] text');
      tl.from(rows, {
        x: -10,
        opacity: 0,
        stagger: 0.08,
        duration: 0.25,
        ease: "power3.out",
      });
    }),

  /* ───── R3C5 시그니처 ⭐ ───── */
  R3C5: (root) =>
    timeline(root, (tl) => {
      const before = root.querySelector('[data-mini="before"]');
      const after = root.querySelector('[data-mini="after"]');
      tl.fromTo(
        before,
        { rotateY: 0 },
        { rotateY: 180, transformOrigin: "center", duration: 0.55, ease: "expo.inOut" }
      )
        .fromTo(
          after,
          { rotateY: -180 },
          { rotateY: 0, transformOrigin: "center", duration: 0.55, ease: "expo.inOut" },
          "<"
        )
        .to(
          after,
          {
            keyframes: [
              { filter: "drop-shadow(0 0 8px var(--accent))", duration: 0.3 },
              { filter: "drop-shadow(0 0 0 transparent)", duration: 0.3 },
            ],
            repeat: -1,
          },
          ">"
        );
    }),

  /* ───── R4 ───── */
  R4C1: (root) =>
    timeline(root, (tl) => {
      const ns = root.querySelectorAll('[data-mini="grid"] rect');
      tl.from(ns, {
        scale: 0,
        transformOrigin: "center",
        stagger: 0.05,
        duration: 0.3,
        ease: "back.out(2)",
      });
    }),

  R4C2: (root) =>
    timeline(root, (tl) => {
      const bars = root.querySelectorAll(".mini-bar");
      tl.from(bars, {
        scaleY: 0,
        transformOrigin: "bottom",
        stagger: { each: 0.04, from: "random" },
        duration: 0.3,
        ease: "back.out(2)",
      });
    }),

  /* ───── R4C3 시그니처 ⭐ ───── */
  R4C3: (root) =>
    timeline(root, (tl) => {
      const ghost = root.querySelector(".mini-bar--ghost");
      const leads = root.querySelectorAll(".mini-bar--lead");
      const u = root.querySelector('[data-mini="u"]');
      tl.from(ghost, {
        scaleX: 0,
        transformOrigin: "left",
        duration: 0.4,
        ease: "expo.out",
      })
        .from(
          leads,
          {
            opacity: 0,
            stagger: 0.05,
            duration: 0.3,
            ease: "power3.out",
          },
          "-=0.2"
        )
        .from(u, { drawSVG: "0%", duration: 0.6, ease: "power2.out" }, "-=0.2")
        .to(
          leads,
          {
            keyframes: [
              { filter: "drop-shadow(0 0 6px var(--accent))", duration: 0.4 },
              { filter: "drop-shadow(0 0 0 transparent)", duration: 0.4 },
            ],
            repeat: -1,
          },
          ">"
        );
    }),

  R4C4: (root) =>
    timeline(root, (tl) => {
      const frames = root.querySelectorAll(".mini-frame");
      tl.from(frames, {
        opacity: 0,
        y: 6,
        stagger: 0.1,
        duration: 0.25,
        ease: "power3.out",
      });
    }),

  R4C5: (root) =>
    timeline(root, (tl) => {
      const ns = root.querySelectorAll(".mini-node");
      tl.from(ns, {
        scale: 0,
        transformOrigin: "center",
        stagger: 0.08,
        duration: 0.3,
        ease: "back.out(2)",
      });
    }),

  /* ───── R5 ───── */
  R5C1: (root) =>
    timeline(root, (tl) => {
      const big = root.querySelectorAll(".mini-board--big");
      tl.from(big, {
        scale: 0.3,
        transformOrigin: "center",
        duration: 0.5,
        ease: "back.out(2)",
      });
    }),

  R5C2: (root) =>
    timeline(root, (tl) => {
      const arrows = root.querySelectorAll(".mini-arrow");
      const search = root.querySelector(".mini-search");
      tl.from(arrows, {
        drawSVG: "0%",
        stagger: 0.15,
        duration: 0.3,
        ease: "power2.out",
      }).to(
        search,
        { rotate: 360, transformOrigin: "center", duration: 1.2, ease: "none", repeat: -1 },
        0
      );
    }),

  /* ───── R5C3 시그니처 ⭐ ───── */
  R5C3: (root) =>
    timeline(root, (tl) => {
      const headL = root.querySelector('[data-mini="head-l"]');
      const headR = root.querySelector('[data-mini="head-r"]');
      const paper = root.querySelector('[data-mini="paper"]');
      tl.fromTo(
        headL,
        { stroke: "var(--text-dim)" },
        {
          stroke: "var(--accent-3)",
          duration: 0.35,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        },
        0
      )
        .from(paper, {
          scale: 0,
          transformOrigin: "center",
          duration: 0.4,
          ease: "back.out(2)",
        })
        .fromTo(
          headR,
          { stroke: "var(--text-dim)" },
          { stroke: "var(--accent-4)", duration: 0.3 },
          "<"
        );
    }),

  R5C4: (root) =>
    timeline(root, (tl) => {
      const tools = root.querySelectorAll(".mini-tool");
      const arrows = root.querySelectorAll(".mini-arrow");
      tl.from(tools, {
        scale: 0,
        transformOrigin: "center",
        stagger: 0.06,
        duration: 0.3,
        ease: "back.out(2)",
      }).from(
        arrows,
        { drawSVG: "0%", stagger: 0.06, duration: 0.25, ease: "power2.out" },
        "-=0.15"
      );
    }),

  /* ───── R5C5 시그니처 ⭐ ───── */
  R5C5: (root) =>
    timeline(root, (tl) => {
      const r1 = root.querySelectorAll('[data-mini="row1"] circle');
      const r2 = root.querySelectorAll('[data-mini="row2"] circle');
      const r3 = root.querySelectorAll('[data-mini="row3"] circle');
      const as = root.querySelectorAll(".mini-arrow");
      tl.from(r1, {
        scale: 0,
        transformOrigin: "center",
        stagger: 0.05,
        duration: 0.25,
        ease: "back.out(2)",
      })
        .from(as[0], { drawSVG: "0%", duration: 0.2 }, ">")
        .from(
          r2,
          {
            scale: 0,
            transformOrigin: "center",
            stagger: 0.06,
            duration: 0.25,
            ease: "back.out(2)",
          },
          ">"
        )
        .from(as[1], { drawSVG: "0%", duration: 0.2 }, ">")
        .from(
          r3,
          {
            scale: 0,
            transformOrigin: "center",
            stagger: 0.05,
            duration: 0.25,
            ease: "back.out(2)",
          },
          ">"
        );
    }),
};

export function attachHoverSignature(cardEl, cardId) {
  const fn = factories[cardId];
  if (!fn) return;

  let tl = null;
  const onEnter = () => {
    if (!tl) tl = fn(cardEl);
    if (!tl) return;
    tl.timeScale(reducedMotion ? 2 : 1);
    tl.play();
  };
  const onLeave = () => {
    if (!tl) return;
    tl.reverse();
  };
  cardEl.addEventListener("mouseenter", onEnter);
  cardEl.addEventListener("mouseleave", onLeave);
  cardEl.addEventListener("focus", onEnter);
  cardEl.addEventListener("blur", onLeave);
}

function timeline(root, build) {
  const tl = gsap.timeline({ paused: true, defaults: { overwrite: "auto" } });
  try {
    build(tl);
  } catch (err) {
    console.warn("hover signature build failed:", err);
    return null;
  }
  return tl;
}
