/** 카드 1장 템플릿 — 그리드용 */
export function renderCardEl(card) {
  const el = document.createElement("article");
  el.className = "card";
  if (card.signature) el.classList.add("card--signature");
  el.dataset.cardId = card.id;
  el.dataset.row = String(card.row);
  el.dataset.col = String(card.col);
  el.dataset.index = String(card.index - 1);
  el.dataset.kind = card.visual.kind;
  el.tabIndex = 0;

  el.innerHTML = `
    <header class="card__meta">
      <span class="card__pos">R${card.row}·C${card.col}</span>
      <span class="card__dot">·</span>
      <span class="card__time">${formatMin(card.durationMin)}</span>
      ${card.signature ? '<span class="card__star" aria-hidden="true">★</span>' : ""}
    </header>
    <div class="card__body">
      <h2 class="card__title">${escape(card.title)}</h2>
      ${card.subtitle ? `<p class="card__sub">${escape(card.subtitle)}</p>` : ""}
    </div>
    <div class="card__visual" data-kind="${card.visual.kind}">
      ${renderMiniVisual(card)}
    </div>
    <div class="card__shine" aria-hidden="true"></div>
  `;
  return el;
}

function formatMin(m) {
  if (m < 1) return `${Math.round(m * 60)}초`;
  if (m % 1 === 0) return `${m}분`;
  return `${m}분`;
}

function escape(s) {
  return String(s).replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])
  );
}

/**
 * 그리드 미니 비주얼 — 카드 hover/click 전에 보이는 *작은* SVG.
 * 카드별 시그너처 hover-signatures.js 에서 이 svg 내부를 잡아 모션 부착.
 */
function renderMiniVisual(card) {
  const id = card.id;
  switch (id) {
    case "R1C1":
      return svgBase(`
        <text x="50" y="58" text-anchor="middle" class="mini-text mini-headline" data-mini="headline">자동완성기</text>
        <line x1="20" y1="78" x2="80" y2="78" class="mini-underline" data-mini="underline" />
        <rect x="78" y="50" width="2" height="14" class="mini-cursor" data-mini="cursor" />
      `);
    case "R1C2":
      return svgBase(`
        <text x="50" y="46" text-anchor="middle" class="mini-text">맥도날드에서</text>
        <rect x="38" y="60" width="24" height="14" rx="2" class="mini-box" data-mini="blank" />
        <g data-mini="floating">
          <text x="20" y="30" class="mini-float">햄버거</text>
          <text x="78" y="32" class="mini-float">감자튀김</text>
          <text x="20" y="90" class="mini-float">오늘</text>
          <text x="78" y="92" class="mini-float">가게</text>
        </g>
      `);
    case "R1C3":
      return svgBase(`
        <rect x="6" y="40" width="22" height="20" rx="3" class="mini-node" data-mini="in" />
        <rect x="40" y="35" width="20" height="30" rx="3" class="mini-node mini-node--accent" data-mini="model" />
        <rect x="72" y="40" width="22" height="20" rx="3" class="mini-node" data-mini="out" />
        <path d="M28 50 L40 50" class="mini-arrow" data-mini="a1" />
        <path d="M60 50 L72 50" class="mini-arrow" data-mini="a2" />
      `);
    case "R1C4":
      return svgBase(`
        <g data-mini="stream">
          <rect x="6"  y="44" width="14" height="12" rx="2" class="mini-tok" />
          <rect x="24" y="44" width="14" height="12" rx="2" class="mini-tok" />
          <rect x="42" y="44" width="14" height="12" rx="2" class="mini-tok" />
          <rect x="60" y="44" width="14" height="12" rx="2" class="mini-tok" />
          <rect x="78" y="44" width="14" height="12" rx="2" class="mini-tok" />
        </g>
      `);
    case "R1C5":
      return svgBase(`
        <g data-mini="bars-left" transform="translate(8 80)">
          <rect x="0"  y="-44" width="10" height="44" class="mini-bar mini-bar--lead" />
          <rect x="14" y="-6"  width="10" height="6"  class="mini-bar" />
          <rect x="28" y="-6"  width="10" height="6"  class="mini-bar" />
        </g>
        <g data-mini="bars-right" transform="translate(60 80)">
          <rect x="0"  y="-22" width="6" height="22" class="mini-bar" />
          <rect x="9"  y="-26" width="6" height="26" class="mini-bar" />
          <rect x="18" y="-20" width="6" height="20" class="mini-bar" />
          <rect x="27" y="-24" width="6" height="24" class="mini-bar" />
        </g>
      `);
    case "R2C1":
      return svgBase(`
        <text x="22" y="36" text-anchor="middle" class="mini-text">단어</text>
        <text x="22" y="58" text-anchor="middle" class="mini-text">글자</text>
        <path d="M10 22 L36 60 M36 22 L10 60" class="mini-x" data-mini="x1" />
        <path d="M10 44 L36 80 M36 44 L10 80" class="mini-x" data-mini="x2" />
        <g data-mini="tokens" transform="translate(46 30)">
          <rect x="0"  y="0"  width="20" height="14" rx="2" class="mini-tok" />
          <rect x="24" y="0"  width="20" height="14" rx="2" class="mini-tok" />
          <text x="10" y="11" text-anchor="middle" class="mini-int">1042</text>
          <text x="34" y="11" text-anchor="middle" class="mini-int">9381</text>
        </g>
      `);
    case "R2C2":
      return svgBase(`
        <g data-mini="tokens">
          <rect x="6"  y="40" width="16" height="20" rx="2" class="mini-tok mini-tok--a" />
          <rect x="24" y="40" width="20" height="20" rx="2" class="mini-tok mini-tok--b" />
          <rect x="46" y="40" width="14" height="20" rx="2" class="mini-tok mini-tok--c" />
          <rect x="62" y="40" width="14" height="20" rx="2" class="mini-tok mini-tok--d" />
          <rect x="78" y="40" width="14" height="20" rx="2" class="mini-tok mini-tok--e" />
        </g>
      `);
    case "R2C3":
      return svgBase(`
        <g data-mini="books" transform="translate(8 30)">
          <rect x="0" y="20" width="22" height="6" class="mini-book" />
          <rect x="2" y="14" width="20" height="6" class="mini-book" />
          <rect x="1" y="8"  width="22" height="6" class="mini-book" />
        </g>
        <path d="M34 50 L60 50" class="mini-arrow" data-mini="flow" />
        <circle cx="76" cy="50" r="12" class="mini-dial" data-mini="dial" />
        <text x="76" y="54" text-anchor="middle" class="mini-int">23B</text>
      `);
    case "R2C4":
      return svgBase(`
        <g data-mini="bars-left" transform="translate(8 80)">
          <rect x="0"  y="-46" width="10" height="46" class="mini-bar mini-bar--lead" />
          <rect x="14" y="-4"  width="10" height="4"  class="mini-bar" />
          <rect x="28" y="-4"  width="10" height="4"  class="mini-bar" />
        </g>
        <g data-mini="bars-right" transform="translate(56 80)">
          <rect x="0"  y="-18" width="7" height="18" class="mini-bar" />
          <rect x="10" y="-22" width="7" height="22" class="mini-bar" />
          <rect x="20" y="-16" width="7" height="16" class="mini-bar" />
          <rect x="30" y="-20" width="7" height="20" class="mini-bar" />
        </g>
      `);
    case "R2C5":
      return svgBase(`
        <rect x="10" y="22" width="80" height="56" rx="4" class="mini-frame" />
        <line x1="10" y1="34" x2="90" y2="34" class="mini-line" />
        <circle cx="18" cy="28" r="2" class="mini-dot" />
        <circle cx="24" cy="28" r="2" class="mini-dot" />
        <circle cx="30" cy="28" r="2" class="mini-dot" />
        <path d="M20 64 Q40 50 60 56 T84 44" class="mini-curve" data-mini="curve" />
      `);
    case "R3C1":
      return svgBase(`
        <text x="50" y="48" text-anchor="middle" class="mini-text">사전학습 완료</text>
        <path d="M30 64 L46 78 L74 50" class="mini-check" data-mini="check" />
      `);
    case "R3C2":
      return svgBase(`
        <rect x="6"  y="20" width="40" height="60" rx="3" class="mini-frame" />
        <rect x="54" y="20" width="40" height="60" rx="3" class="mini-frame" />
        <line x1="10" y1="34" x2="42" y2="34" class="mini-line" />
        <line x1="10" y1="44" x2="42" y2="44" class="mini-line" />
        <line x1="10" y1="54" x2="42" y2="54" class="mini-line" />
        <line x1="10" y1="64" x2="42" y2="64" class="mini-line" />
        <line x1="58" y1="46" x2="90" y2="46" class="mini-line mini-line--accent" />
      `);
    case "R3C3":
      return svgBase(`
        <circle cx="20" cy="50" r="9" class="mini-node" data-mini="n1" />
        <circle cx="50" cy="50" r="9" class="mini-node" data-mini="n2" />
        <circle cx="80" cy="50" r="9" class="mini-node" data-mini="n3" />
        <path d="M29 50 L41 50" class="mini-arrow" data-mini="a1" />
        <path d="M59 50 L71 50" class="mini-arrow" data-mini="a2" />
      `);
    case "R3C4":
      return svgBase(`
        <g data-mini="rows">
          <text x="14" y="30" class="mini-text mini-text--sm">형식 ○</text>
          <text x="14" y="48" class="mini-text mini-text--sm">친절 ○</text>
          <text x="14" y="66" class="mini-text mini-text--sm">안전 ○</text>
          <text x="14" y="84" class="mini-text mini-text--sm">정확도 △</text>
        </g>
      `);
    case "R3C5":
      return svgBase(`
        <rect x="6"  y="22" width="40" height="56" rx="3" class="mini-frame mini-frame--before" data-mini="before" />
        <rect x="54" y="22" width="40" height="56" rx="3" class="mini-frame mini-frame--after" data-mini="after" />
        <text x="26" y="54" text-anchor="middle" class="mini-text mini-text--sm">a room</text>
        <text x="74" y="54" text-anchor="middle" class="mini-text mini-text--sm mini-text--accent">Dumbledore</text>
      `);
    case "R4C1":
      return svgBase(`
        <g data-mini="grid">
          <rect x="6"  y="14" width="20" height="20" rx="2" class="mini-node" />
          <rect x="30" y="14" width="20" height="20" rx="2" class="mini-node" />
          <rect x="54" y="14" width="20" height="20" rx="2" class="mini-node" />
          <rect x="78" y="14" width="14" height="20" rx="2" class="mini-node" />
        </g>
        <path d="M50 40 L50 70" class="mini-arrow" />
        <text x="50" y="86" text-anchor="middle" class="mini-text">?</text>
      `);
    case "R4C2":
      return svgBase(`
        <g transform="translate(8 80)">
          <rect x="0"  y="-44" width="14" height="44" class="mini-bar mini-bar--lead" />
        </g>
        <g transform="translate(40 80)">
          <rect x="0"  y="-16" width="7" height="16" class="mini-bar" />
          <rect x="10" y="-22" width="7" height="22" class="mini-bar" />
          <rect x="20" y="-12" width="7" height="12" class="mini-bar" />
          <rect x="30" y="-18" width="7" height="18" class="mini-bar" />
          <rect x="40" y="-10" width="7" height="10" class="mini-bar" />
        </g>
      `);
    case "R4C3":
      return svgBase(`
        <g data-mini="bar" transform="translate(8 36)">
          <rect x="0"  y="0" width="84" height="12" rx="2" class="mini-bar mini-bar--ghost" />
          <rect x="0"  y="0" width="14" height="12" class="mini-bar mini-bar--lead" />
          <rect x="70" y="0" width="14" height="12" class="mini-bar mini-bar--lead" />
        </g>
        <path d="M10 86 Q50 50 90 86" class="mini-curve" data-mini="u" />
      `);
    case "R4C4":
      return svgBase(`
        <rect x="6"  y="20" width="40" height="60" rx="3" class="mini-frame mini-frame--danger" />
        <rect x="54" y="20" width="40" height="60" rx="3" class="mini-frame mini-frame--ok" />
        <text x="26" y="54" text-anchor="middle" class="mini-text mini-text--sm">환각</text>
        <text x="74" y="54" text-anchor="middle" class="mini-text mini-text--sm">"모릅니다"</text>
      `);
    case "R4C5":
      return svgBase(`
        <rect x="6"  y="22" width="22" height="16" rx="2" class="mini-node" />
        <rect x="38" y="22" width="22" height="16" rx="2" class="mini-node" />
        <rect x="70" y="22" width="22" height="16" rx="2" class="mini-node" />
        <path d="M50 42 L50 64" class="mini-arrow" />
        <text x="50" y="80" text-anchor="middle" class="mini-text">?</text>
      `);
    case "R5C1":
      return svgBase(`
        <rect x="10" y="58" width="22" height="16" rx="2" class="mini-board" />
        <rect x="40" y="32" width="50" height="42" rx="2" class="mini-board mini-board--big" />
      `);
    case "R5C2":
      return svgBase(`
        <rect x="6"  y="36" width="20" height="28" rx="2" class="mini-db" />
        <path d="M26 50 L46 50" class="mini-arrow" />
        <circle cx="56" cy="50" r="8" class="mini-search" />
        <path d="M64 50 L82 50" class="mini-arrow" />
        <rect x="82" y="38" width="12" height="24" rx="2" class="mini-node mini-node--accent" />
      `);
    case "R5C3":
      return svgBase(`
        <circle cx="26" cy="46" r="10" class="mini-head" data-mini="head-l" />
        <text x="26" y="76" text-anchor="middle" class="mini-text mini-text--sm">암산</text>
        <circle cx="72" cy="46" r="10" class="mini-head" data-mini="head-r" />
        <rect x="60" y="62" width="24" height="14" rx="1" class="mini-paper" data-mini="paper" />
      `);
    case "R5C4":
      return svgBase(`
        <circle cx="50" cy="50" r="14" class="mini-node mini-node--accent" />
        <circle cx="20" cy="32" r="6" class="mini-tool" />
        <circle cx="80" cy="32" r="6" class="mini-tool" />
        <circle cx="20" cy="68" r="6" class="mini-tool" />
        <circle cx="80" cy="68" r="6" class="mini-tool" />
        <path d="M36 50 Q44 30 26 32" class="mini-arrow" />
        <path d="M64 50 Q56 30 74 32" class="mini-arrow" />
      `);
    case "R5C5":
      return svgBase(`
        <g data-mini="row1">
          <circle cx="14" cy="30" r="5" class="mini-node" />
          <circle cx="30" cy="30" r="5" class="mini-node" />
          <circle cx="46" cy="30" r="5" class="mini-node" />
          <circle cx="62" cy="30" r="5" class="mini-node" />
        </g>
        <g data-mini="row2">
          <circle cx="22" cy="56" r="5" class="mini-node mini-node--danger" />
          <circle cx="42" cy="56" r="5" class="mini-node mini-node--danger" />
          <circle cx="62" cy="56" r="5" class="mini-node mini-node--danger" />
        </g>
        <g data-mini="row3">
          <circle cx="14" cy="82" r="5" class="mini-node mini-node--accent" />
          <circle cx="30" cy="82" r="5" class="mini-node mini-node--accent" />
          <circle cx="46" cy="82" r="5" class="mini-node mini-node--accent" />
          <circle cx="62" cy="82" r="5" class="mini-node mini-node--accent" />
        </g>
        <path d="M30 35 L30 50" class="mini-arrow" />
        <path d="M42 60 L42 76" class="mini-arrow" />
      `);
    default:
      return svgBase(`<rect x="10" y="20" width="80" height="60" rx="4" class="mini-frame" />`);
  }
}

function svgBase(inner) {
  return `<svg class="mini" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${inner}</svg>`;
}
