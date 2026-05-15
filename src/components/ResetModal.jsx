export function ResetModal({ onCancel, onConfirm }) {
  return (
    <div className="reset-modal show" role="dialog" aria-modal="true" aria-labelledby="reset-title">
      <div className="reset-title" id="reset-title">¿REINICIAR EXPEDICIÓN?</div>
      <div className="reset-text">Se borrará el progreso guardado, la moral y el inventario. La expedición volverá a Burgos.</div>
      <div className="reset-actions">
        <button type="button" onClick={onCancel}>CANCELAR</button>
        <button type="button" onClick={onConfirm}>REINICIAR</button>
      </div>
    </div>
  );
}
