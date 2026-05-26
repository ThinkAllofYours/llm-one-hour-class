import gsap from "gsap";

const SAMPLES = [
  {
    label: "영어 — 깔끔하게 2 토큰",
    text: "Hello world",
    tokens: [
      { t: "Hello", id: 9906, color: "a" },
      { t: " world", id: 1917, color: "b" },
    ],
  },
  {
    label: "한국어 — 글자 하나가 여러 토큰",
    text: "안녕하세요 반갑습니다",
    tokens: [
      { t: "안", id: 53192, color: "c" },
      { t: "녕", id: 47140, color: "d" },
      { t: "하", id: 38432, color: "a" },
      { t: "세", id: 38601, color: "b" },
      { t: "요", id: 28178, color: "e" },
      { t: " 반", id: 13948, color: "c" },
      { t: "갑", id: 24028, color: "d" },
      { t: "습", id: 17889, color: "a" },
      { t: "니", id: 14910, color: "b" },
      { t: "다", id: 33177, color: "e" },
    ],
  },
  {
    label: "이모지 — 보통 1~2 토큰",
    text: "🍔🍕🍟",
    tokens: [
      { t: "🍔", id: 99020, color: "a" },
      { t: "🍕", id: 99030, color: "b" },
      { t: "🍟", id: 99040, color: "c" },
    ],
  },
  {
    label: "strawberry — 'r'은 모델 눈에 보이지 않는다",
    text: "strawberry",
    tokens: [
      { t: "straw", id: 41241, color: "a" },
      { t: "berry", id: 71872, color: "b" },
    ],
  },
];

export function mountTokenizerEmbed(slotEl, card) {
  const root = document.createElement("div");
  root.className = "iv iv-tokenizer";
  root.innerHTML = `
    <div class="ivtk__head">
      <button class="ivtk__open" type="button">
        OpenAI Tokenizer 새 탭 열기 ↗
      </button>
    </div>
    <div class="ivtk__stage">
      <div class="ivtk__label" data-label></div>
      <div class="ivtk__text" data-text></div>
      <div class="ivtk__tokens" data-tokens></div>
      <div class="ivtk__ids" data-ids></div>
    </div>
    <p class="iv__caption">모델은 텍스트가 아니라 정수 시퀀스를 본다. 한국어는 토큰 수가 영어의 3~4배.</p>
  `;
  slotEl.appendChild(root);

  const labelEl = root.querySelector("[data-label]");
  const textEl = root.querySelector("[data-text]");
  const tokensEl = root.querySelector("[data-tokens]");
  const idsEl = root.querySelector("[data-ids]");
  let idx = 0;
  let timer = null;

  function showSample(i) {
    const s = SAMPLES[i % SAMPLES.length];
    labelEl.textContent = s.label;
    textEl.textContent = s.text;
    tokensEl.replaceChildren();
    idsEl.replaceChildren();
    s.tokens.forEach((tok) => {
      const span = document.createElement("span");
      span.className = `ivtk__tok ivtk__tok--${tok.color}`;
      span.textContent = tok.t.replace(/ /g, "·");
      tokensEl.appendChild(span);
      const id = document.createElement("span");
      id.className = "ivtk__id";
      id.textContent = String(tok.id);
      idsEl.appendChild(id);
    });
    gsap.from(textEl, { y: 12, opacity: 0, duration: 0.35, ease: "expo.out" });
    gsap.from(tokensEl.children, {
      y: 16,
      opacity: 0,
      scale: 0.7,
      transformOrigin: "center bottom",
      stagger: 0.04,
      duration: 0.4,
      ease: "back.out(2)",
      delay: 0.1,
    });
    gsap.from(idsEl.children, {
      opacity: 0,
      stagger: 0.04,
      duration: 0.3,
      delay: 0.25,
    });
  }

  function next() {
    idx = (idx + 1) % SAMPLES.length;
    showSample(idx);
  }

  showSample(0);
  timer = setInterval(next, 4200);
  root.querySelector(".ivtk__stage").addEventListener("click", () => {
    clearInterval(timer);
    next();
    timer = setInterval(next, 4200);
  });
  root.querySelector(".ivtk__open").addEventListener("click", () => {
    window.open(card.visual.url, "_blank", "noopener");
  });

  return () => {
    clearInterval(timer);
  };
}
