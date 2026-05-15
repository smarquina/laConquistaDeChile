import { CHILE_THRESHOLD, MAX_DISTANCE } from '../data/gameConfig';

export function ProgressTrack({ distance }) {
  const slots = Array.from({ length: 25 });

  return (
    <>
      <div className="stats-row">
        <span>PROGRESO</span>
        <span>{distance} / {MAX_DISTANCE}</span>
      </div>
      <div className="track-container">
        <div className="traveler" style={{ left: `${(distance / MAX_DISTANCE) * 100}%` }}>
          {distance < CHILE_THRESHOLD ? '🐎' : '⛵'}
        </div>
        {slots.map((_, index) => {
          const filled = index * 2 < distance;
          const phaseClass = index < 8 ? 'red' : index < 17 ? 'orange' : 'green';
          return <div className={`slot ${filled ? phaseClass : ''}`} key={index} />;
        })}
      </div>
      <div className="city-labels">
        <span>BURGOS</span>
        <span>BARCELONA</span>
        <span>SANTIAGO</span>
      </div>
    </>
  );
}
