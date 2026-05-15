export function DiceModal({ dice, onRoll, onClose }) {
  if (!dice.open) return null;

  const result = dice.value <= 3
    ? '1-3: Roberto BEBE solo.'
    : '4-6: Roberto INVITA a 3.';

  return (
    <div className="dice-modal" onClick={onClose}>
      <p>DADO DEL REINO</p>
      <button className={`dice ${dice.rolled ? '' : 'rolling-ready'}`} type="button" onClick={(event) => { event.stopPropagation(); onRoll(); }}>
        {dice.value || '?'}
      </button>
      <p className="dice-result">{dice.rolled ? result : 'Pulsa para lanzar'}</p>
      {dice.rolled && <p className="dice-tip">(TOCA PARA CERRAR)</p>}
    </div>
  );
}
