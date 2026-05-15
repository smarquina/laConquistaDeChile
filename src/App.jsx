import { useCallback } from 'react';
import { ControlHub } from './components/ControlHub';
import { DiceModal } from './components/DiceModal';
import { IntroScreen } from './components/IntroScreen';
import { Inventory } from './components/Inventory';
import { ProgressTrack } from './components/ProgressTrack';
import { ResetModal } from './components/ResetModal';
import { StoryModal } from './components/StoryModal';
import { TaskCard } from './components/TaskCard';
import { Toast } from './components/Toast';
import { useGameController } from './hooks/useGameController';
import { useTurnTimer } from './hooks/useTurnTimer';
import './styles.css';

export default function App() {
  const { state, actions } = useGameController();
  const timeoutToast = useCallback(() => {
    actions.showToast('¡TIEMPO!', 'Turno terminado');
  }, [actions]);
  const timer = useTurnTimer(timeoutToast);

  const overlayVisible =
    state.dice.open ||
    Boolean(state.toast) ||
    state.showStory ||
    state.showReset;

  return (
    <>
      {state.showIntro && <IntroScreen onStart={actions.startIntro} />}
      {overlayVisible && <div className="overlay" />}

      <DiceModal dice={state.dice} onRoll={actions.rollDice} onClose={actions.closeDice} />
      {state.showStory && (
        <StoryModal
          required={state.requiredStory}
          onClose={actions.closeStory}
          onComplete={actions.completeStory}
        />
      )}
      {state.showReset && <ResetModal onCancel={actions.closeReset} onConfirm={actions.resetGame} />}
      <Toast toast={state.toast} onClose={actions.closeToast} />

      <main className="game-board">
        <h1 className="header-title">LA CONQUISTA DE CHILE</h1>
        <div className="help-row">
          <button className="help-btn" type="button" onClick={actions.openStory}>CÓMO JUGAR</button>
        </div>

        <ProgressTrack distance={state.distance} />

        <ControlHub
          moral={state.moral}
          onAdjustMoral={actions.adjustMoral}
          onGetPower={actions.getPower}
          time={timer.time}
          timerRunning={timer.running}
          onToggleTimer={timer.toggle}
        />

        <TaskCard task={state.task} complete={state.gameComplete} />

        <div className="action-btns">
          <button className="btn-game success" type="button" disabled={state.gameComplete} onClick={() => actions.step(true)}>
            LOGRADO
          </button>
          <button className="btn-game fail" type="button" disabled={state.gameComplete} onClick={() => actions.step(false)}>
            FALLO
          </button>
        </div>

        <Inventory inventory={state.inventory} onUsePower={actions.usePower} />

        <div className="reset-link-row">
          <button type="button" onClick={actions.openReset}>REINICIAR EXPEDICIÓN</button>
        </div>
      </main>
    </>
  );
}
