import { DEFAULT_INVENTORY, DEFAULT_MORAL, MAX_DISTANCE, VALID_INVENTORY_ITEMS } from '../data/gameConfig';
import { clamp } from './random';

const KEYS = {
  distance: 'd',
  moral: 'm',
  inventory: 'p',
  tutorialCompleted: 'tutorialCompleted'
};

export function sanitizeInventory(items) {
  if (!Array.isArray(items)) return [...DEFAULT_INVENTORY];
  const cleanItems = items.filter(item => typeof item === 'string' && VALID_INVENTORY_ITEMS.includes(item));
  return cleanItems.length ? cleanItems : [...DEFAULT_INVENTORY];
}

export function readSavedGame() {
  const savedDistance = parseInt(localStorage.getItem(KEYS.distance), 10);
  const savedMoral = parseInt(localStorage.getItem(KEYS.moral), 10);
  let savedInventory = null;

  try {
    savedInventory = JSON.parse(localStorage.getItem(KEYS.inventory) || 'null');
  } catch {
    savedInventory = null;
  }

  const distance = Number.isNaN(savedDistance) ? 0 : clamp(savedDistance, 0, MAX_DISTANCE);
  const moral = Number.isNaN(savedMoral) ? DEFAULT_MORAL : clamp(savedMoral, 0, 10);
  const inventory = sanitizeInventory(savedInventory);
  const tutorialCompleted = localStorage.getItem(KEYS.tutorialCompleted) === 'true';
  const hasRealSavedGame =
    distance > 0 ||
    moral !== DEFAULT_MORAL ||
    JSON.stringify(inventory) !== JSON.stringify(DEFAULT_INVENTORY);

  if (!tutorialCompleted && !hasRealSavedGame) {
    clearGameState();
  }

  return {
    distance,
    moral,
    inventory,
    tutorialCompleted,
    hasRealSavedGame,
    canPersist: tutorialCompleted || hasRealSavedGame
  };
}

export function saveGameState({ distance, moral, inventory }) {
  localStorage.setItem(KEYS.distance, String(distance));
  localStorage.setItem(KEYS.moral, String(moral));
  localStorage.setItem(KEYS.inventory, JSON.stringify(sanitizeInventory(inventory)));
}

export function markTutorialCompleted() {
  localStorage.setItem(KEYS.tutorialCompleted, 'true');
}

export function clearGameState() {
  localStorage.removeItem(KEYS.distance);
  localStorage.removeItem(KEYS.moral);
  localStorage.removeItem(KEYS.inventory);
  localStorage.removeItem(KEYS.tutorialCompleted);
}
