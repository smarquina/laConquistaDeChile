export function IntroScreen({ onStart }) {
  return (
    <div className="intro-screen" aria-label="Inicio de La Conquista de Chile">
      <img src="/assets/RoberUribe.avif" alt="Roberto Uribe" />
      <div className="intro-shade" />
      <button className="intro-action" type="button" onClick={onStart}>
        COMENZAR EL JUEGO
      </button>
    </div>
  );
}
