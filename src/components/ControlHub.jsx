import { MoralPanel } from './MoralPanel';

export function ControlHub({ moral, onAdjustMoral, onGetPower, time, timerRunning, onToggleTimer }) {
  return (
    <div className="control-hub">
      <MoralPanel moral={moral} onAdjust={onAdjustMoral} />

      <button className="reward-box" type="button" onClick={onGetPower}>
        <span>BOTÍN</span>
        <div className="chest">
          <div />
        </div>
      </button>

      <div className="hourglass-box">
        <div className="hourglass">
          <div className="sand-top" style={{ transform: `scaleY(${time / 60})` }} />
          <div className="sand-bottom" style={{ height: `${100 - (time / 60) * 100}%` }} />
        </div>
        <span className="time-display">00:{String(time).padStart(2, '0')}</span>
        <button className="timer-btn" type="button" onClick={onToggleTimer}>
          {timerRunning ? 'STOP' : 'START'}
        </button>
      </div>
    </div>
  );
}
