import gsap from "gsap";

const TOKENS = [
  "사용자",
  "님께서",
  " 물어보신",
  " 점심",
  "은",
  " 보통",
  " 12",
  "시",
  "에",
  " 먹어요",
  ".",
  " 그리고",
  " ChatGPT",
  "는",
  " 답을",
  " 한",
  " 토큰",
  "씩",
  " 만들어요",
  ".",
];

export function mountTypingStream(slotEl, card) {
  const root = document.createElement("div");
  root.className = "iv iv-typing";
  root.innerHTML = `
    <div class="ivts__head">실시간 토큰 스트림</div>
    <div class="ivts__stream" data-stream></div>
    <p class="iv__caption">한 토큰씩 만들어진다. 모델도 자기 답을 미리 알지 못한다.</p>
  `;
  slotEl.appendChild(root);

  const streamEl = root.querySelector("[data-stream]");
  let i = 0;
  let timer = null;

  function pushNext() {
    if (i >= TOKENS.length) {
      // 끝나면 클리어 후 재시작
      setTimeout(() => {
        i = 0;
        streamEl.replaceChildren();
        run();
      }, 1500);
      return;
    }
    const span = document.createElement("span");
    span.className = "ivts__tok";
    span.textContent = TOKENS[i];
    streamEl.appendChild(span);
    gsap.from(span, {
      y: 14,
      opacity: 0,
      duration: 0.25,
      ease: "back.out(2)",
    });
    i++;
  }

  function run() {
    timer = setInterval(pushNext, 220);
  }
  run();

  return () => {
    clearInterval(timer);
  };
}
