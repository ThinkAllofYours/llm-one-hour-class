import gsap from "gsap";

const HOGWARTS_RE = /(Dumbledore|Great Hall|dungeon|wand)/gi;

export function mountBeforeAfter(slotEl, card) {
  const root = document.createElement("div");
  root.className = "iv iv-before-after";
  root.innerHTML = `
    <div class="ivba__panels">
      <div class="ivba__panel ivba__panel--before">
        <header class="ivba__label">학습 전 — 평범한 인터넷 영어</header>
        <p class="ivba__quote">
          <strong>“Harry walked into</strong>
          <span class="ivba__after-text" data-before></span>”
        </p>
      </div>
      <div class="ivba__panel ivba__panel--after">
        <header class="ivba__label">학습 후 — 호그와트 분위기</header>
        <p class="ivba__quote">
          <strong>“Harry walked into</strong>
          <span class="ivba__after-text" data-after></span>”
        </p>
      </div>
    </div>
    <div class="ivba__video" data-video>
      <video preload="metadata" muted playsinline loop>
        <source src="${card.visual.videoSrc}" type="video/mp4" />
      </video>
      <div class="ivba__video-fallback">
        백업 영상 자리 — 발표일 전날 ${card.visual.videoSrc}로 캡처 영상 교체.
      </div>
    </div>
    <p class="iv__caption">같은 모델, 같은 입력. 학습한 텍스트가 분포 전체를 다른 세계로 끌고 간다.</p>
  `;
  slotEl.appendChild(root);

  const before = root.querySelector("[data-before]");
  const after = root.querySelector("[data-after]");

  // before 텍스트는 평이하게
  before.textContent = " " + card.visual.before;
  // after 텍스트는 하이라이트 sweep 적용
  const afterHTML = card.visual.after.replace(
    HOGWARTS_RE,
    '<mark class="ivba__hl">$1</mark>'
  );
  after.innerHTML = " " + afterHTML;

  const tl = gsap.timeline();
  tl.from(root.querySelector(".ivba__panel--before"), {
    rotateY: 90,
    opacity: 0,
    transformOrigin: "right center",
    duration: 0.7,
    ease: "expo.out",
  })
    .from(
      root.querySelector(".ivba__panel--after"),
      {
        rotateY: -90,
        opacity: 0,
        transformOrigin: "left center",
        duration: 0.7,
        ease: "expo.out",
      },
      "-=0.5"
    )
    .from(
      root.querySelectorAll(".ivba__hl"),
      {
        backgroundColor: "rgba(255,184,0,0.0)",
        color: "var(--text)",
        duration: 0.4,
        stagger: 0.2,
        ease: "power2.out",
      },
      "-=0.2"
    );

  // 영상 자동 재생 시도 (없으면 fallback 노출)
  const video = root.querySelector("video");
  const fallback = root.querySelector(".ivba__video-fallback");
  video?.play().catch(() => {});
  video?.addEventListener("error", () => {
    video.style.display = "none";
    fallback.classList.add("is-visible");
  });
  video?.addEventListener("loadeddata", () => {
    fallback.style.display = "none";
  });
  // 5초 지나도 loadeddata 못 받으면 fallback 노출
  const fallbackTimer = setTimeout(() => {
    if (video.readyState < 2) {
      fallback.classList.add("is-visible");
    }
  }, 5000);

  return () => {
    tl.kill();
    clearTimeout(fallbackTimer);
    video?.pause();
  };
}
