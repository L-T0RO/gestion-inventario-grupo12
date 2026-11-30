import '../../styles/AlertasStockBajoPanel.css';

export default function AlertasStockBajoPanel({ resumen }) {
  if (!resumen) return null;

  const {
    totalMovimientos = 0,
    totalIngresos = 0,
    totalEgresos = 0,
    valorizacionTotal = 0,
    alertasStockBajo = [],
  } = resumen;

  return (
    <section className="mov-alertas-wrapper">
      <div className="mov-metrics-grid">
        <div className="mov-metric-card">
          <span className="mov-metric-label">Total movimientos</span>
          <span className="mov-metric-value">{totalMovimientos}</span>
        </div>
        <div className="mov-metric-card">
          <span className="mov-metric-label">Ingresos acumulados</span>
          <span className="mov-metric-value">{totalIngresos}</span>
        </div>
        <div className="mov-metric-card">
          <span className="mov-metric-label">Egresos acumulados</span>
          <span className="mov-metric-value">{totalEgresos}</span>
        </div>
        <div className="mov-metric-card">
          <span className="mov-metric-label">Valorización estimada</span>
          <span className="mov-metric-value">
            ${valorizacionTotal.toLocaleString('es-AR')}
          </span>
        </div>
      </div>

      <div className="mov-alert-card">
        <div className="mov-alert-header">
          <h3 className="mov-alert-title">Alertas de stock bajo ({alertasStockBajo.length})</h3>
          <span className={alertasStockBajo.length > 0 ? 'mov-badge-low' : 'mov-badge-ok'}>
            {alertasStockBajo.length > 0
              ? `${alertasStockBajo.length} en alerta`
              : 'Stock normal'}
          </span>
        </div>

        {alertasStockBajo.length === 0 ? (
          <p className="mov-alert-empty">No hay productos por debajo del stock mínimo.</p>
        ) : (
          <ul className="mov-alert-list">
            {alertasStockBajo.map((item) => (
              <li key={item.productoId}>
                <strong>{item.productoNombre}</strong> — Stock actual: {item.stockActual} (Mínimo: {item.stockMinimo})
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}