export function MoralPanel({ moral, onAdjust }) {
  return (
    <div>
      <div className="panel-title">MORAL <span>{moral}/10</span></div>
      <div className="pixel-bar-bg">
        {Array.from({ length: 10 }).map((_, index) => (
          <div className={`pixel-segment ${index < moral ? 'active' : ''}`} key={index} />
        ))}
      </div>
      <div className="moral-actions">
        <button className="m-btn add" type="button" onClick={() => onAdjust(1)}>+</button>
        <button className="m-btn remove" type="button" onClick={() => onAdjust(-1)}>-</button>
      </div>
    </div>
  );
}
