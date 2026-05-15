export function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

export function randomEventThreshold() {
  return Math.floor(Math.random() * 5) + 4;
}

export function rollD6() {
  return Math.floor(Math.random() * 6) + 1;
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
