export function Inventory({ inventory, onUsePower }) {
  return (
    <>
      <div className="inventory-title">INVENTARIO</div>
      <div className="active-powers">
        {inventory.map((power, index) => {
          const permanent = power.endsWith('(Perm)');
          return (
            <div className="power-item" key={`${power}-${index}`}>
              <span>{power.replace('(Perm)', '').trim()}</span>
              {permanent ? (
                <span className="perm-badge">P</span>
              ) : (
                <button type="button" onClick={() => onUsePower(index)}>X</button>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
