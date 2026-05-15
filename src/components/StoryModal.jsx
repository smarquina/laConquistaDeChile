import { useState } from 'react';
import { STORY_STEPS } from '../data/gameConfig';

export function StoryModal({ required, onClose, onComplete }) {
  const [stepIndex, setStepIndex] = useState(0);
  const step = STORY_STEPS[stepIndex];
  const isLast = stepIndex === STORY_STEPS.length - 1;

  function next() {
    if (isLast) {
      onComplete();
      return;
    }
    setStepIndex(current => current + 1);
  }

  return (
    <div className="story-modal" role="dialog" aria-modal="true" aria-labelledby="story-title">
      <div className="story-inner">
        <div className="story-kicker">PASO {stepIndex + 1} / {STORY_STEPS.length}</div>
        <h2 id="story-title">{step.title}</h2>
        <p className="story-body">{step.body}</p>
        <div className="story-example">{step.example}</div>
        <div className="story-progress">
          {STORY_STEPS.map((_, index) => (
            <div className={`story-dot ${index <= stepIndex ? 'active' : ''}`} key={index} />
          ))}
        </div>
        <div className="story-actions">
          <button type="button" disabled={stepIndex === 0} onClick={() => setStepIndex(current => current - 1)}>
            ATRÁS
          </button>
          <button type="button" disabled={required} onClick={onClose}>
            CERRAR
          </button>
          <button type="button" onClick={next}>
            {isLast ? 'EMPEZAR' : 'SIGUIENTE'}
          </button>
        </div>
      </div>
    </div>
  );
}
