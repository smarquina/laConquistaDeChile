export function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className="toast show" onClick={onClose} role="button" tabIndex={0}>
      <div>{toast.title}</div>
      <div>{toast.message}</div>
      <div className="toast-hint">( PULSA )</div>
    </div>
  );
}
