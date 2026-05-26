import { state, setActiveCardIndex, onState } from "./state.js";
import { cards } from "./data/cards.js";
import { flipToFullscreen, flipToGrid, flipToCard } from "./motion/flip.js";

export function setupKeyboard() {
  // 그리드 active card focus 표시
  syncActiveCardClass();
  onState(syncActiveCardClass);

  window.addEventListener("keydown", (e) => {
    // 입력 요소 위에선 무시
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

    const key = e.key;
    if (state.mode === "grid") {
      if (key === "ArrowRight") {
        e.preventDefault();
        moveActive(+1);
      } else if (key === "ArrowLeft") {
        e.preventDefault();
        moveActive(-1);
      } else if (key === "ArrowDown") {
        e.preventDefault();
        moveActive(+5);
      } else if (key === "ArrowUp") {
        e.preventDefault();
        moveActive(-5);
      } else if (key === "Enter" || key === " ") {
        e.preventDefault();
        enterActiveCard();
      } else if (key === "g" || key === "G") {
        setActiveCardIndex(0);
      } else if (key === "Escape") {
        // already in grid
      }
    } else if (state.mode === "fullscreen") {
      if (key === "ArrowRight") {
        e.preventDefault();
        flipToCard("next");
      } else if (key === "ArrowLeft") {
        e.preventDefault();
        flipToCard("prev");
      } else if (key === "Escape" || key === "g" || key === "G") {
        e.preventDefault();
        flipToGrid();
      } else if (key === "Enter") {
        // signal interactive — emit custom event
        document.dispatchEvent(new CustomEvent("fullscreen:step"));
      }
    }
  });
}

function moveActive(delta) {
  const next = state.activeCardIndex + delta;
  if (next < 0 || next >= cards.length) return;
  setActiveCardIndex(next);
}

function enterActiveCard() {
  const cardEl = document.querySelector(
    `.card[data-index="${state.activeCardIndex}"]`
  );
  if (cardEl) flipToFullscreen(cardEl);
}

function syncActiveCardClass() {
  document.querySelectorAll(".card.is-active-grid").forEach((el) =>
    el.classList.remove("is-active-grid")
  );
  const cardEl = document.querySelector(
    `.card[data-index="${state.activeCardIndex}"]`
  );
  if (cardEl) {
    cardEl.classList.add("is-active-grid");
    if (state.mode === "grid") cardEl.focus({ preventScroll: true });
  }
}
