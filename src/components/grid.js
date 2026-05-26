import { renderCardEl } from "./card.js";

export function renderGrid(cards) {
  const wrap = document.createElement("div");
  wrap.className = "grid-wrap";
  wrap.innerHTML = `
    <header class="grid-header">
      <h1 class="grid-title">LLM <span class="grid-title__accent">엄청 많이 읽은 자동완성기</span></h1>
      <p class="grid-sub">1시간 점심 클래스 · 25장</p>
    </header>
    <section class="grid" role="grid" aria-label="강의 카드 5x5"></section>
  `;
  const gridEl = wrap.querySelector(".grid");
  cards.forEach((c) => {
    const cardEl = renderCardEl(c);
    cardEl.setAttribute("role", "gridcell");
    gridEl.appendChild(cardEl);
  });
  return wrap;
}
