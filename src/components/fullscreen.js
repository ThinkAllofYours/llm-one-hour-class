import { cards } from "../data/cards.js";
import { renderNoteBullets } from "./note-bullets.js";
import { mountInteractive, unmountInteractive } from "../interactives/static-svg.js";

let fullscreenEl = null;

export function ensureFullscreenEl() {
  if (fullscreenEl) return fullscreenEl;
  const el = document.createElement("section");
  el.className = "fullscreen";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <header class="fullscreen__bar">
      <button class="fs-btn fs-btn--home" type="button" data-action="home" aria-label="그리드로 (G)" title="그리드로 (G)">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1v-8.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>
        </svg>
      </button>
      <span class="fullscreen__pos"></span>
      <span class="fullscreen__spacer"></span>
      <button class="fs-btn" type="button" data-action="prev" aria-label="이전 카드 (←)" title="이전 카드 (←)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <span class="fullscreen__index"></span>
      <button class="fs-btn" type="button" data-action="next" aria-label="다음 카드 (→)" title="다음 카드 (→)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
    </header>
    <div class="fullscreen__inner">
      <div class="fullscreen__main">
        <h1 class="fullscreen__title"></h1>
        <p class="fullscreen__sub"></p>
        <p class="fullscreen__phrase"></p>
        <div class="fullscreen__slot" data-slot></div>
      </div>
      <aside class="fullscreen__note" data-note></aside>
    </div>
    <div class="fullscreen__progress">
      <div class="fullscreen__progress-fill" data-progress></div>
    </div>
  `;
  fullscreenEl = el;
  return el;
}

export function renderFullscreen(card) {
  const el = ensureFullscreenEl();
  el.dataset.cardId = card.id;
  el.dataset.kind = card.visual.kind;
  if (card.signature) el.classList.add("is-signature");
  else el.classList.remove("is-signature");

  el.querySelector(".fullscreen__pos").textContent = `R${card.row}·C${card.col}`;
  el.querySelector(".fullscreen__index").textContent = `${card.index}/25`;
  el.querySelector(".fullscreen__title").textContent = card.title;
  el.querySelector(".fullscreen__sub").textContent = card.subtitle || "";
  el.querySelector(".fullscreen__phrase").textContent = card.headlinePhrase || "";
  el.querySelector("[data-note]").replaceChildren(renderNoteBullets(card.noteBullets));

  const slot = el.querySelector("[data-slot]");
  unmountInteractive(slot);
  mountInteractive(slot, card);

  // progress
  const fill = el.querySelector("[data-progress]");
  const pct = (card.index / cards.length) * 100;
  fill.style.width = `${pct}%`;

  // prev/next disabled 상태
  const prevBtn = el.querySelector('[data-action="prev"]');
  const nextBtn = el.querySelector('[data-action="next"]');
  if (prevBtn) prevBtn.disabled = card.index <= 1;
  if (nextBtn) nextBtn.disabled = card.index >= cards.length;

  return el;
}

export function attachFullscreenControls({ home, prev, next }) {
  const el = ensureFullscreenEl();
  el.querySelectorAll("[data-action]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const action = btn.dataset.action;
      if (action === "home") home();
      else if (action === "prev") prev();
      else if (action === "next") next();
    });
  });
}

export function activateFullscreen() {
  const el = ensureFullscreenEl();
  el.classList.add("is-active");
  el.setAttribute("aria-hidden", "false");
  document.body.classList.add("is-fullscreen");
}

export function deactivateFullscreen() {
  const el = ensureFullscreenEl();
  el.classList.remove("is-active");
  el.setAttribute("aria-hidden", "true");
  document.body.classList.remove("is-fullscreen");
  const slot = el.querySelector("[data-slot]");
  unmountInteractive(slot);
}

export function getFullscreenEl() {
  return fullscreenEl;
}
