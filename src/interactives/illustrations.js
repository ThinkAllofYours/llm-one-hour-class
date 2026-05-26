/**
 * 시그니처 6장 외 19장의 정적 SVG 풀스크린 일러스트.
 * 카드별 asset 키로 매핑. path draw / 노드 점등 같은 진입 모션이 자동 재생.
 */
import gsap from "gsap";

export function mountStaticIllustration(slotEl, card) {
  const root = document.createElement("div");
  root.className = "iv iv-static";
  root.innerHTML = `
    <div class="ivst__stage" data-stage></div>
    <p class="iv__caption" data-cap></p>
  `;
  slotEl.appendChild(root);

  const stage = root.querySelector("[data-stage]");
  const cap = root.querySelector("[data-cap]");
  const asset = card.visual.asset;

  const { svg, caption } = ASSETS[asset] || ASSETS.headline;
  stage.innerHTML = svg;
  if (caption) {
    cap.textContent = caption;
  } else {
    cap.remove();
  }

  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(stage.querySelectorAll("[data-anim='in']"), {
    opacity: 0,
    y: 22,
    stagger: 0.08,
    duration: 0.5,
  });
  const paths = stage.querySelectorAll("[data-anim='draw']");
  if (paths.length) {
    tl.from(
      paths,
      { drawSVG: "0%", stagger: 0.1, duration: 0.6, ease: "power2.out" },
      "-=0.3"
    );
  }
  const pulse = stage.querySelectorAll("[data-anim='pulse']");
  if (pulse.length) {
    gsap.to(pulse, {
      keyframes: [
        { filter: "drop-shadow(0 0 10px var(--accent))", duration: 0.6 },
        { filter: "drop-shadow(0 0 0 transparent)", duration: 0.6 },
      ],
      stagger: 0.15,
      repeat: -1,
    });
  }
  return () => tl.kill();
}

/* ─── 카드별 정적 SVG + 캡션 ─────────────────────────────────── */
const ASSETS = {
  headline: {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <text x="500" y="200" text-anchor="middle" class="ill-headline" data-anim="in">
          LLM = 엄청 많이 읽은 자동완성기
        </text>
        <line x1="200" y1="240" x2="800" y2="240" class="ill-underline" data-anim="draw" />
      </svg>
    `,
    caption: '',
  },
  icebreaker: {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <text x="240" y="140" class="ill-headline" data-anim="in">맥도날드에서</text>
        <rect x="540" y="100" width="220" height="60" rx="6" class="ill-blank" data-anim="pulse" />
        <text x="240" y="260" class="ill-headline" data-anim="in">점심클래스는</text>
        <rect x="540" y="220" width="220" height="60" rx="6" class="ill-blank" data-anim="pulse" />
      </svg>
    `,
    caption: '머리에 처음 떠오르는 단어 하나만.',
  },
  "next-token-flow": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <rect x="50"  y="140" width="180" height="80" rx="10" class="ill-node" data-anim="in" />
        <text x="140" y="186" text-anchor="middle" class="ill-text">"맥도날드"</text>

        <path d="M230 180 L380 180" class="ill-arrow" data-anim="draw" />

        <rect x="380" y="120" width="240" height="120" rx="14" class="ill-node ill-node--accent" data-anim="in" />
        <text x="500" y="170" text-anchor="middle" class="ill-text ill-text--lg">모델</text>
        <text x="500" y="200" text-anchor="middle" class="ill-text ill-text--sm">파라미터 수십억 개</text>

        <path d="M620 180 L770 180" class="ill-arrow" data-anim="draw" />

        <g data-anim="in">
          <rect x="780" y="80"  width="170" height="34" rx="6" class="ill-pill"/>
          <text x="800" y="103" class="ill-text ill-text--sm">햄버거 30%</text>
        </g>
        <g data-anim="in">
          <rect x="780" y="124" width="170" height="34" rx="6" class="ill-pill"/>
          <text x="800" y="147" class="ill-text ill-text--sm">감자튀김 20%</text>
        </g>
        <g data-anim="in">
          <rect x="780" y="168" width="170" height="34" rx="6" class="ill-pill"/>
          <text x="800" y="191" class="ill-text ill-text--sm">오늘 12%</text>
        </g>
        <g data-anim="in">
          <rect x="780" y="212" width="170" height="34" rx="6" class="ill-pill"/>
          <text x="800" y="235" class="ill-text ill-text--sm">가게 8%</text>
        </g>
        <g data-anim="in">
          <rect x="780" y="256" width="170" height="34" rx="6" class="ill-pill"/>
          <text x="800" y="279" class="ill-text ill-text--sm">... (수만 후보)</text>
        </g>
      </svg>
    `,
    caption: '입력 → 모델 → 다음 토큰 확률 분포. 거기서 하나 뽑고, 또 뽑고, 또 뽑고.',
  },
  "tokens-not-words": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <g data-anim="in">
          <text x="200" y="120" class="ill-text ill-text--lg">단어</text>
          <path d="M150 95 L260 145 M260 95 L150 145" class="ill-x" data-anim="draw" />
        </g>
        <g data-anim="in">
          <text x="200" y="260" class="ill-text ill-text--lg">글자</text>
          <path d="M150 235 L260 285 M260 235 L150 285" class="ill-x" data-anim="draw" />
        </g>

        <text x="540" y="120" class="ill-text ill-text--lg">토큰 = 자주 같이 나오는 글자 덩어리</text>
        <g class="ill-tokens" data-anim="in" transform="translate(540 180)">
          <rect x="0"   y="0" width="60" height="60" rx="6" class="ill-tok ill-tok--a" />
          <rect x="70"  y="0" width="80" height="60" rx="6" class="ill-tok ill-tok--b" />
          <rect x="160" y="0" width="50" height="60" rx="6" class="ill-tok ill-tok--c" />
          <rect x="220" y="0" width="70" height="60" rx="6" class="ill-tok ill-tok--d" />
          <text x="30"  y="38" text-anchor="middle" class="ill-text ill-text--sm">straw</text>
          <text x="110" y="38" text-anchor="middle" class="ill-text ill-text--sm">berry</text>
          <text x="185" y="38" text-anchor="middle" class="ill-text ill-text--sm">안</text>
          <text x="255" y="38" text-anchor="middle" class="ill-text ill-text--sm">녕하</text>
        </g>

        <text x="540" y="280" class="ill-text ill-text--sm ill-text--accent" data-anim="in">
          → 모델 입장에선 그냥 정수 시퀀스 (41241, 71872, 53192, ...)
        </text>
      </svg>
    `,
    caption: '단어도 글자도 아닌, "토큰"이라는 정수 시퀀스만 모델은 본다.',
  },
  "pretrain-dials": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <g class="ill-books" data-anim="in" transform="translate(60 90)">
          <rect x="0"  y="120" width="160" height="22" class="ill-book"/>
          <rect x="6"  y="92"  width="148" height="22" class="ill-book"/>
          <rect x="2"  y="64"  width="156" height="22" class="ill-book"/>
          <rect x="10" y="36"  width="140" height="22" class="ill-book"/>
          <rect x="4"  y="8"   width="152" height="22" class="ill-book"/>
          <text x="80" y="180" text-anchor="middle" class="ill-text ill-text--sm">위키 / 책 / 코드 / 뉴스</text>
        </g>
        <path d="M240 180 L380 180" class="ill-arrow" data-anim="draw" />
        <rect x="380" y="100" width="280" height="160" rx="16" class="ill-node ill-node--accent" data-anim="in" />
        <text x="520" y="160" text-anchor="middle" class="ill-text ill-text--lg">빈칸 채우기</text>
        <text x="520" y="200" text-anchor="middle" class="ill-text ill-text--sm">"맥도날드에서 ___" → 햄버거</text>
        <text x="520" y="230" text-anchor="middle" class="ill-text ill-text--sm">수억·수조 번 반복</text>

        <path d="M660 180 L780 180" class="ill-arrow" data-anim="draw" />
        <g data-anim="in" transform="translate(780 90)">
          <circle cx="80" cy="90" r="80" class="ill-dial-bg" />
          <circle cx="80" cy="90" r="80" class="ill-dial-fg" data-anim="pulse" />
          <text x="80" y="80" text-anchor="middle" class="ill-text ill-text--lg">23B</text>
          <text x="80" y="108" text-anchor="middle" class="ill-text ill-text--sm">다이얼 230억 개</text>
          <text x="80" y="190" text-anchor="middle" class="ill-text ill-text--sm">7B · 23B · 70B · 405B</text>
        </g>
      </svg>
    `,
    caption: '인터넷 글 → 빈칸 채우기 게임 → 수십억 개 다이얼이 분포에 맞춰진다.',
  },
  "colab-setup": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <rect x="60" y="40" width="880" height="280" rx="12" class="ill-frame" data-anim="in" />
        <rect x="60" y="40" width="880" height="40" rx="12" class="ill-frame-head" data-anim="in" />
        <circle cx="88"  cy="60" r="6" class="ill-dot ill-dot--r"/>
        <circle cx="106" cy="60" r="6" class="ill-dot ill-dot--y"/>
        <circle cx="124" cy="60" r="6" class="ill-dot ill-dot--g"/>
        <text x="160" y="66" class="ill-text ill-text--sm">finetune-gpt2-harrypotter.ipynb</text>

        <text x="100" y="130" class="ill-code" data-anim="in">model = GPT2LMHeadModel.from_pretrained("gpt2")</text>
        <text x="100" y="170" class="ill-code" data-anim="in">trainer.train()  # 5~10분</text>
        <text x="100" y="210" class="ill-code" data-anim="in">model.generate("Harry walked into")</text>

        <rect x="100" y="240" width="780" height="50" rx="6" class="ill-progress" data-anim="in" />
        <rect x="100" y="240" width="320" height="50" rx="6" class="ill-progress-fill" data-anim="pulse" />
        <text x="500" y="272" text-anchor="middle" class="ill-text ill-text--sm">학습 진행 중 · 백그라운드</text>
      </svg>
    `,
    caption: 'GPT-2 small에 해리포터 텍스트를 추가 학습. 결과는 R3C5에서.',
  },
  "pretrain-done": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <rect x="120" y="80" width="760" height="200" rx="20" class="ill-node" data-anim="in"/>
        <text x="500" y="160" text-anchor="middle" class="ill-headline">사전학습 완료</text>
        <text x="500" y="210" text-anchor="middle" class="ill-text ill-text--sm">= 그냥 자동완성기 (친절 ❌, 비서 ❌)</text>
        <path d="M380 250 L460 280 L640 200" class="ill-check" data-anim="draw" />
      </svg>
    `,
    caption: '여기까지는 ChatGPT가 아니다. 자동완성기 한 마리.',
  },
  "completion-vs-assistant": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <rect x="40"  y="40" width="440" height="280" rx="12" class="ill-frame ill-frame--before" data-anim="in"/>
        <text x="60"  y="80" class="ill-text ill-text--sm ill-text--dim">사전학습 모델</text>
        <text x="60"  y="120" class="ill-text">대한민국의 수도는 서울입니다.</text>
        <text x="60"  y="150" class="ill-text">일본의 수도는 도쿄입니다.</text>
        <text x="60"  y="180" class="ill-text">중국의 수도는 베이징입니다.</text>
        <text x="60"  y="210" class="ill-text">프랑스의 수도는 파리입니다.</text>
        <text x="60"  y="240" class="ill-text ill-text--dim">독일의 수도는...</text>

        <rect x="520" y="40" width="440" height="280" rx="12" class="ill-frame ill-frame--after" data-anim="in"/>
        <text x="540" y="80" class="ill-text ill-text--sm ill-text--accent">ChatGPT (RLHF)</text>
        <text x="540" y="160" class="ill-text ill-text--lg">대한민국의 수도는 서울입니다.</text>
        <text x="540" y="220" class="ill-text ill-text--sm ill-text--dim">— 한 문장으로 끝.</text>
      </svg>
    `,
    caption: '같은 질문, 답 *형식*이 통째로 다르다. RLHF의 결과물.',
  },
  "rlhf-3steps": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <g data-anim="in">
          <circle cx="160" cy="180" r="60" class="ill-node"/>
          <text x="160" y="170" text-anchor="middle" class="ill-text ill-text--sm">1) 사람</text>
          <text x="160" y="200" text-anchor="middle" class="ill-text ill-text--sm">비교 라벨</text>
        </g>
        <path d="M220 180 L340 180" class="ill-arrow" data-anim="draw"/>
        <g data-anim="in">
          <circle cx="400" cy="180" r="60" class="ill-node ill-node--accent"/>
          <text x="400" y="170" text-anchor="middle" class="ill-text ill-text--sm">2) 보상</text>
          <text x="400" y="200" text-anchor="middle" class="ill-text ill-text--sm">모델</text>
        </g>
        <path d="M460 180 L580 180" class="ill-arrow" data-anim="draw"/>
        <g data-anim="in">
          <circle cx="640" cy="180" r="60" class="ill-node"/>
          <text x="640" y="170" text-anchor="middle" class="ill-text ill-text--sm">3) 강화</text>
          <text x="640" y="200" text-anchor="middle" class="ill-text ill-text--sm">학습</text>
        </g>
        <text x="500" y="320" text-anchor="middle" class="ill-text ill-text--sm ill-text--dim">한 줄: 자동완성기에 예의 교육</text>
      </svg>
    `,
    caption: '3단계로 끝. 매니저가 신입 알바생을 매일 코칭하는 그림.',
  },
  "rlhf-what-it-learns": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <text x="500" y="60" text-anchor="middle" class="ill-headline">RLHF가 가르치는 것</text>
        <g data-anim="in" transform="translate(140 110)">
          <rect width="220" height="80" rx="10" class="ill-node ill-node--accent"/>
          <text x="110" y="40" text-anchor="middle" class="ill-text">형식 ○</text>
          <text x="110" y="62" text-anchor="middle" class="ill-text ill-text--sm">답의 톤·구조</text>
        </g>
        <g data-anim="in" transform="translate(390 110)">
          <rect width="220" height="80" rx="10" class="ill-node ill-node--accent"/>
          <text x="110" y="40" text-anchor="middle" class="ill-text">친절 ○</text>
          <text x="110" y="62" text-anchor="middle" class="ill-text ill-text--sm">평균 사용자 선호</text>
        </g>
        <g data-anim="in" transform="translate(640 110)">
          <rect width="220" height="80" rx="10" class="ill-node ill-node--accent"/>
          <text x="110" y="40" text-anchor="middle" class="ill-text">안전 ○</text>
          <text x="110" y="62" text-anchor="middle" class="ill-text ill-text--sm">위험 회피</text>
        </g>
        <g data-anim="in" transform="translate(390 240)">
          <rect width="220" height="80" rx="10" class="ill-node ill-node--danger"/>
          <text x="110" y="40" text-anchor="middle" class="ill-text">정확도 △</text>
          <text x="110" y="62" text-anchor="middle" class="ill-text ill-text--sm">미세하게 손해</text>
        </g>
      </svg>
    `,
    caption: '도덕 학습이 아니라 *평균이 좋아하는 패턴*. 친절은 통계.',
  },
  "bridge-to-part2": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <text x="500" y="50" text-anchor="middle" class="ill-headline">1부 정리 — 4원리</text>
        <g data-anim="in">
          <rect x="80"  y="100" width="180" height="80" rx="10" class="ill-node"/>
          <text x="170" y="148" text-anchor="middle" class="ill-text ill-text--sm">다음 토큰 예측</text>
        </g>
        <g data-anim="in">
          <rect x="290" y="100" width="180" height="80" rx="10" class="ill-node"/>
          <text x="380" y="148" text-anchor="middle" class="ill-text ill-text--sm">토큰</text>
        </g>
        <g data-anim="in">
          <rect x="500" y="100" width="180" height="80" rx="10" class="ill-node"/>
          <text x="590" y="148" text-anchor="middle" class="ill-text ill-text--sm">사전학습</text>
        </g>
        <g data-anim="in">
          <rect x="710" y="100" width="180" height="80" rx="10" class="ill-node"/>
          <text x="800" y="148" text-anchor="middle" class="ill-text ill-text--sm">RLHF</text>
        </g>
        <path d="M500 200 L500 280" class="ill-arrow" data-anim="draw"/>
        <text x="500" y="320" text-anchor="middle" class="ill-text ill-text--lg ill-text--accent">→ 그래서 실무에서는?</text>
      </svg>
    `,
    caption: '이 그림 그대로 펼치면 실무 한계 3개가 *직접* 나온다.',
  },
  "hallucination-then-now": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <rect x="40"  y="40" width="440" height="280" rx="12" class="ill-frame ill-frame--danger" data-anim="in"/>
        <text x="60"  y="80" class="ill-text ill-text--sm ill-text--dim">옛날 (GPT-3.5)</text>
        <text x="60"  y="130" class="ill-text">"학생 A에 대해 알려줘"</text>
        <text x="60"  y="180" class="ill-text ill-text--danger">"학생 A는 어제 이차방정식 3개를 풀었어요…"</text>
        <text x="60"  y="220" class="ill-text ill-text--sm ill-text--dim">→ 가상의 학생을 자신 있게 지어냄</text>

        <rect x="520" y="40" width="440" height="280" rx="12" class="ill-frame ill-frame--ok" data-anim="in"/>
        <text x="540" y="80" class="ill-text ill-text--sm ill-text--accent">최근 (Claude Sonnet 4.7)</text>
        <text x="540" y="130" class="ill-text">"학생 A에 대해 알려줘"</text>
        <text x="540" y="180" class="ill-text ill-text--accent">"매스플랫의 학생 A 정보는 제게 없습니다."</text>
        <text x="540" y="220" class="ill-text ill-text--sm ill-text--dim">→ 솔직하게 모른다고 답</text>

        <text x="500" y="310" text-anchor="middle" class="ill-text ill-text--sm ill-text--dim">단, *애매한 영역*에선 여전히 자신 있게 틀린다.</text>
      </svg>
    `,
    caption: '환각은 줄었지만 사라지지 않았다. 결국 답: context를 충분히 줘라.',
  },
  "bridge-to-part3": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <g data-anim="in">
          <rect x="100" y="100" width="200" height="80" rx="10" class="ill-node ill-node--danger"/>
          <text x="200" y="148" text-anchor="middle" class="ill-text">잡음</text>
        </g>
        <g data-anim="in">
          <rect x="400" y="100" width="200" height="80" rx="10" class="ill-node ill-node--danger"/>
          <text x="500" y="148" text-anchor="middle" class="ill-text">길이</text>
        </g>
        <g data-anim="in">
          <rect x="700" y="100" width="200" height="80" rx="10" class="ill-node ill-node--danger"/>
          <text x="800" y="148" text-anchor="middle" class="ill-text">환각</text>
        </g>
        <path d="M500 200 L500 280" class="ill-arrow" data-anim="draw"/>
        <text x="500" y="320" text-anchor="middle" class="ill-text ill-text--lg ill-text--accent">→ 업계 해결책 4가지</text>
      </svg>
    `,
    caption: '한계 3개 → 해결책 4개로 가는 다리.',
  },
  "long-context": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <g data-anim="in" transform="translate(80 130)">
          <rect width="100" height="80" rx="6" class="ill-board"/>
          <text x="50" y="46" text-anchor="middle" class="ill-text ill-text--sm">4k</text>
          <text x="50" y="100" text-anchor="middle" class="ill-text ill-text--sm ill-text--dim">옛날 칠판</text>
        </g>
        <path d="M200 170 L320 170" class="ill-arrow" data-anim="draw"/>
        <g data-anim="in" transform="translate(340 50)">
          <rect width="540" height="260" rx="10" class="ill-board ill-board--big"/>
          <text x="270" y="120" text-anchor="middle" class="ill-text ill-text--lg">1M ~ 2M 토큰</text>
          <text x="270" y="160" text-anchor="middle" class="ill-text ill-text--sm">Claude 100만 · Gemini 200만</text>
          <text x="270" y="250" text-anchor="middle" class="ill-text ill-text--sm ill-text--dim">— 책 몇 권을 한 번에</text>
        </g>
        <text x="500" y="340" text-anchor="middle" class="ill-text ill-text--sm ill-text--dim">한계: lost in the middle은 그대로</text>
      </svg>
    `,
    caption: '칠판을 키운다. 단, 학생이 다 본다는 뜻은 아님.',
  },
  rag: {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <g data-anim="in" transform="translate(40 130)">
          <rect width="140" height="100" rx="8" class="ill-db"/>
          <text x="70" y="56" text-anchor="middle" class="ill-text ill-text--sm">매스플랫 DB</text>
          <text x="70" y="80" text-anchor="middle" class="ill-text ill-text--sm ill-text--dim">학생 · 문제</text>
        </g>
        <path d="M180 180 L260 180" class="ill-arrow" data-anim="draw"/>
        <g data-anim="in" transform="translate(260 130)">
          <circle cx="60" cy="50" r="50" class="ill-search"/>
          <text x="60" y="56" text-anchor="middle" class="ill-text ill-text--sm">검색</text>
        </g>
        <path d="M380 180 L480 180" class="ill-arrow" data-anim="draw"/>
        <g data-anim="in" transform="translate(480 100)">
          <rect width="240" height="160" rx="10" class="ill-frame ill-frame--accent"/>
          <text x="120" y="50" text-anchor="middle" class="ill-text">프롬프트 앞에 끼움</text>
          <text x="120" y="90" text-anchor="middle" class="ill-text ill-text--sm">[검색 결과] + 사용자 질문</text>
        </g>
        <path d="M720 180 L800 180" class="ill-arrow" data-anim="draw"/>
        <g data-anim="in" transform="translate(800 130)">
          <rect width="140" height="100" rx="8" class="ill-node ill-node--accent"/>
          <text x="70" y="56" text-anchor="middle" class="ill-text">LLM</text>
        </g>
        <text x="500" y="330" text-anchor="middle" class="ill-text ill-text--sm ill-text--dim">모델 재학습 ❌, 입력에 끼워넣기 ✅ — 책 가져가는 시험</text>
      </svg>
    `,
    caption: '회사 데이터를 모델에 *물려준다*. 지금 모든 회사용 AI의 기본.',
  },
  "agent-loop": {
    svg: `
      <svg viewBox="0 0 1000 360" class="ill" preserveAspectRatio="xMidYMid meet">
        <g data-anim="in">
          <circle cx="500" cy="180" r="80" class="ill-node ill-node--accent"/>
          <text x="500" y="190" text-anchor="middle" class="ill-text ill-text--lg">모델</text>
        </g>
        <g data-anim="in">
          <circle cx="240" cy="100" r="40" class="ill-tool"/>
          <text x="240" y="106" text-anchor="middle" class="ill-text ill-text--sm">검색</text>
        </g>
        <g data-anim="in">
          <circle cx="240" cy="260" r="40" class="ill-tool"/>
          <text x="240" y="266" text-anchor="middle" class="ill-text ill-text--sm">계산</text>
        </g>
        <g data-anim="in">
          <circle cx="760" cy="100" r="40" class="ill-tool"/>
          <text x="760" y="106" text-anchor="middle" class="ill-text ill-text--sm">코드</text>
        </g>
        <g data-anim="in">
          <circle cx="760" cy="260" r="40" class="ill-tool"/>
          <text x="760" y="266" text-anchor="middle" class="ill-text ill-text--sm">memory</text>
        </g>
        <path d="M428 145 Q 320 110 280 110" class="ill-arrow" data-anim="draw"/>
        <path d="M280 250 Q 360 245 420 215" class="ill-arrow" data-anim="draw"/>
        <path d="M572 145 Q 680 110 720 110" class="ill-arrow" data-anim="draw"/>
        <path d="M720 250 Q 640 245 580 215" class="ill-arrow" data-anim="draw"/>
        <text x="500" y="340" text-anchor="middle" class="ill-text ill-text--sm ill-text--dim">도구 호출 → 결과 → 다음 행동 (여러 턴 루프)</text>
      </svg>
    `,
    caption: 'agent = 도구 쓸 줄 아는 직원. Claude Code · Cursor · Devin.',
  },
};
