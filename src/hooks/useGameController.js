import { useEffect, useMemo, useState } from 'react';
import { EVENTS, MAX_DISTANCE, POWERS } from '../data/gameConfig';
import { PREGUNTAS_DB, RETOS_DB } from '../data/tasks';
import { clamp, randomEventThreshold, randomItem, rollD6 } from '../utils/random';
import { clearGameState, markTutorialCompleted, readSavedGame, saveGameState } from '../utils/storage';

function selectTask(distance) {
  if (distance >= MAX_DISTANCE) return null;

  const loc = distance < 25 ? 'eu' : 'cl';
  const questions = PREGUNTAS_DB.filter(item => item.loc === loc);
  const challenges = RETOS_DB.filter(item => item.loc === loc);

  if (Math.random() < 0.35 && challenges.length > 0) {
    return randomItem(challenges);
  }

  return randomItem(questions);
}

function applyEvent(event, state) {
  return {
    distance: clamp(state.distance + (event.distanceDelta || 0), 0, MAX_DISTANCE),
    moral: clamp(state.moral + (event.moralDelta || 0), 0, 10)
  };
}

export function useGameController() {
  const savedGame = useMemo(() => readSavedGame(), []);
  const [distance, setDistance] = useState(savedGame.distance);
  const [moral, setMoral] = useState(savedGame.moral);
  const [inventory, setInventory] = useState(savedGame.inventory);
  const [canPersist, setCanPersist] = useState(savedGame.canPersist);
  const [task, setTask] = useState(() => selectTask(savedGame.distance));
  const [eventCounter, setEventCounter] = useState(() => randomEventThreshold());
  const [toast, setToast] = useState(null);
  const [dice, setDice] = useState({ open: false, rolled: false, value: null });
  const [showIntro, setShowIntro] = useState(!savedGame.tutorialCompleted && !savedGame.hasRealSavedGame);
  const [requiredStory, setRequiredStory] = useState(false);
  const [showStory, setShowStory] = useState(false);
  const [showReset, setShowReset] = useState(false);
  const [victoryShown, setVictoryShown] = useState(false);

  const gameComplete = distance >= MAX_DISTANCE;

  useEffect(() => {
    if (!canPersist) return;
    saveGameState({ distance, moral, inventory });
  }, [canPersist, distance, moral, inventory]);

  useEffect(() => {
    if (gameComplete) {
      setTask(null);
    } else if (!task) {
      setTask(selectTask(distance));
    }
  }, [distance, gameComplete, task]);

  function startIntro() {
    setShowIntro(false);
    setRequiredStory(true);
    setShowStory(true);
  }

  function completeStory() {
    setRequiredStory(false);
    setShowStory(false);
    setCanPersist(true);
    markTutorialCompleted();
    saveGameState({ distance, moral, inventory });
  }

  function closeStory() {
    if (requiredStory) return;
    setShowStory(false);
  }

  function openStory() {
    setRequiredStory(false);
    setShowStory(true);
  }

  function closeToast() {
    setToast(null);
  }

  function showToast(title, message) {
    setToast({ title, message });
  }

  function finishGame() {
    setTask(null);
    if (!victoryShown) {
      setVictoryShown(true);
      setToast({
        title: '¡VICTORIA!',
        message: 'La expedición ha llegado a Santiago de Chile. Fin de la conquista.'
      });
    }
  }

  function step(win) {
    if (gameComplete || !task) return;

    if (!win) {
      setDistance(current => clamp(current - 1, 0, MAX_DISTANCE));
      setDice({ open: true, rolled: false, value: null });
      return;
    }

    const nextDistance = clamp(distance + (task.pts || 1), 0, MAX_DISTANCE);
    setDistance(nextDistance);

    if (nextDistance >= MAX_DISTANCE) {
      finishGame();
      return;
    }

    const nextCounter = eventCounter - 1;
    if (nextCounter <= 0) {
      const loc = nextDistance < 25 ? 'eu' : 'cl';
      const event = randomItem(EVENTS[loc]);
      const changed = applyEvent(event, { distance: nextDistance, moral });
      setDistance(changed.distance);
      setMoral(changed.moral);
      setEventCounter(randomEventThreshold());
      if (changed.distance >= MAX_DISTANCE) {
        finishGame();
      } else {
        setToast({ title: `¡EVENTO: ${event.name}!`, message: event.description });
      }
    } else {
      setEventCounter(nextCounter);
    }

    setTask(selectTask(nextDistance));
  }

  function rollDice() {
    if (dice.rolled) return;
    setTimeout(() => {
      setDice({ open: true, rolled: true, value: rollD6() });
    }, 800);
  }

  function closeDice() {
    if (!dice.rolled) return;
    setDice({ open: false, rolled: false, value: null });
    setTask(selectTask(distance));
  }

  function adjustMoral(delta) {
    setMoral(current => clamp(current + delta, 0, 10));
  }

  function getPower() {
    if (moral < 8) {
      setToast({ title: 'AVISO', message: 'Falta moral (8 min)' });
      return;
    }

    setInventory(current => [...current, randomItem(POWERS)]);
    setMoral(current => clamp(current - 2, 0, 10));
  }

  function usePower(index) {
    setInventory(current => current.filter((_, itemIndex) => itemIndex !== index));
  }

  function resetGame() {
    clearGameState();
    window.location.reload();
  }

  return {
    state: {
      distance,
      moral,
      inventory,
      task,
      toast,
      dice,
      showIntro,
      showStory,
      requiredStory,
      showReset,
      gameComplete
    },
    actions: {
      startIntro,
      completeStory,
      closeStory,
      openStory,
      closeToast,
      showToast,
      step,
      rollDice,
      closeDice,
      adjustMoral,
      getPower,
      usePower,
      openReset: () => setShowReset(true),
      closeReset: () => setShowReset(false),
      resetGame
    }
  };
}
