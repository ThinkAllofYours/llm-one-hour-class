import { cards } from "./data/cards.js";

export const state = {
  mode: "grid", // "grid" | "fullscreen"
  activeCardIndex: 0, // 0..24
};

const listeners = new Set();
export function onState(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
function emit() {
  listeners.forEach((fn) => fn(state));
}

export function setMode(next) {
  if (state.mode === next) return;
  state.mode = next;
  syncHash();
  emit();
}

export function setActiveCardIndex(next) {
  const clamped = Math.max(0, Math.min(cards.length - 1, next));
  if (state.activeCardIndex === clamped) {
    emit();
    return;
  }
  state.activeCardIndex = clamped;
  syncHash();
  emit();
}

export function activeCard() {
  return cards[state.activeCardIndex];
}

function syncHash() {
  const card = activeCard();
  const next =
    state.mode === "grid" ? "#grid" : `#card/${card?.id ?? "R1C1"}`;
  if (location.hash !== next) {
    history.replaceState(null, "", next);
  }
}
