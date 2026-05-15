import { useEffect, useMemo, useState } from 'react';

export function TaskCard({ task, complete }) {
  const [showAnswer, setShowAnswer] = useState(false);
  const taskKey = useMemo(() => {
    if (!task) return '';
    return `${task.type}|${task.q}|${task.a || ''}`;
  }, [task]);

  useEffect(() => {
    setShowAnswer(false);
  }, [taskKey]);

  if (complete) {
    return (
      <div className="main-card">
        <div className="q-type">[ SANTIAGO: VICTORIA ]</div>
        <div>¡La expedición ha llegado a Santiago de Chile! La conquista se ha completado.</div>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="main-card">
        <div className="q-type">[ PREPARANDO EXPEDICIÓN ]</div>
        <div>CARGANDO...</div>
      </div>
    );
  }

  return (
    <div className="main-card">
      <div className="q-type">[ {task.type} ]</div>
      <div>{task.q}</div>
      {task.a && (
        <button className="answer-box" type="button" onClick={() => setShowAnswer(true)}>
          VER RESPUESTA
          {showAnswer && <div className="answer-text">{task.a}</div>}
        </button>
      )}
    </div>
  );
}
