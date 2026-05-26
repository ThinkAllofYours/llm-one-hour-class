/**
 * 풀스크린 메인 슬롯 mount/unmount 라우터.
 *  - visual.kind 에 따라 적절한 인터랙티브 또는 정적 SVG를 마운트.
 *  - 재진입 시 unmount 후 재 mount → 상태 초기화 (architecture §4.6).
 */
import { mountProbabilityBars } from "./probability-bars.js";
import { mountTokenizerEmbed } from "./tokenizer-embed.js";
import { mountTypingStream } from "./typing-stream.js";
import { mountBeforeAfter } from "./before-after.js";
import { mountLostInMiddle } from "./lost-in-middle.js";
import { mountSandboxReasoning } from "./sandbox-reasoning.js";
import { mountOverviewDiagram } from "./overview-diagram.js";
import { mountIcebreaker } from "./icebreaker.js";
import { mountStaticIllustration } from "./illustrations.js";

const cleanups = new WeakMap();

export function mountInteractive(slotEl, card) {
  unmountInteractive(slotEl);
  slotEl.dataset.kind = card.visual.kind;
  let cleanup;
  switch (card.visual.kind) {
    case "probability-bars":
      cleanup = mountProbabilityBars(slotEl, card);
      break;
    case "tokenizer-embed":
      cleanup = mountTokenizerEmbed(slotEl, card);
      break;
    case "typing-stream":
      cleanup = mountTypingStream(slotEl, card);
      break;
    case "before-after":
      cleanup = mountBeforeAfter(slotEl, card);
      break;
    case "lost-in-middle":
      cleanup = mountLostInMiddle(slotEl, card);
      break;
    case "sandbox-reasoning":
      cleanup = mountSandboxReasoning(slotEl, card);
      break;
    case "overview-diagram":
      cleanup = mountOverviewDiagram(slotEl, card);
      break;
    case "icebreaker":
      cleanup = mountIcebreaker(slotEl, card);
      break;
    case "static-svg":
    default:
      cleanup = mountStaticIllustration(slotEl, card);
      break;
  }
  if (cleanup) cleanups.set(slotEl, cleanup);
}

export function unmountInteractive(slotEl) {
  const fn = cleanups.get(slotEl);
  if (fn) {
    try {
      fn();
    } catch (e) {
      console.warn("interactive cleanup failed:", e);
    }
    cleanups.delete(slotEl);
  }
  slotEl.replaceChildren();
}
