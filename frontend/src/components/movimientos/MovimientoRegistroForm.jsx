import { useEffect, useState } from 'react';
import { MOVIMIENTO_INITIAL_FORM } from '../../types/movimiento.types';
import '../../styles/MovimientoRegistroForm.css';

export default function MovimientoRegistroForm({
  movimientoSeleccionado = null,
  onSubmit,
  onCancel,
  onDelete,
}) {
  const [form, setForm] = useState(MOVIMIENTO_INITIAL_FORM);

  useEffect(() => {
    if (movimientoSeleccionado) {
      setForm({
        productoId: movimientoSeleccionado.productoId ?? '',
        productoNombre: movimientoSeleccionado.productoNombre ?? '',
        tipo: movimientoSeleccionado.tipo ?? 'INGRESO',
        cantidad: movimientoSeleccionado.cantidad ?? 1,
        usuarioId: movimientoSeleccionado.usuarioId ?? 3,
        usuarioNombre: movimientoSeleccionado.usuarioNombre ?? 'Tiago de Rosa Cajarabilla',
        fechaHora: movimientoSeleccionado.fechaHora
          ? new Date(movimientoSeleccionado.fechaHora).toISOString().slice(0, 16)
          : '',
        observacion: movimientoSeleccionado.observacion ?? '',
      });
    } else {
      setForm(MOVIMIENTO_INITIAL_FORM);
    }
  }, [movimientoSeleccionado]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      productoId: Number(form.productoId),
      cantidad: Number(form.cantidad),
      usuarioId: Number(form.usuarioId),
      fechaHora: form.fechaHora ? new Date(form.fechaHora).toISOString() : new Date().toISOString(),
    });
  };

  return (
    <form className="mov-form-card" onSubmit={handleSubmit}>
      <div className="mov-form-header">
        <h3 className="mov-form-title">
          {movimientoSeleccionado
            ? `Movimiento #${movimientoSeleccionado.id}`
            : 'Registrar Movimiento'}
        </h3>
        <p className="mov-form-subtitle">
          {movimientoSeleccionado
            ? 'Visualizá o modificá los datos del registro seleccionado'
            : 'Cargá un ingreso o egreso de mercadería en tiempo real'}
        </p>
      </div>

      <div className="mov-form-grid">
        <div className="mov-form-field">
          <label className="mov-form-label">ID Producto</label>
          <input
            className="mov-form-input"
            type="number"
            name="productoId"
            value={form.productoId}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mov-form-field">
          <label className="mov-form-label">Cantidad</label>
          <input
            className="mov-form-input"
            type="number"
            name="cantidad"
            min="1"
            value={form.cantidad}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mov-form-field mov-form-field-full">
          <label className="mov-form-label">Nombre Producto</label>
          <input
            className="mov-form-input"
            type="text"
            name="productoNombre"
            value={form.productoNombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mov-form-field mov-form-field-full">
          <label className="mov-form-label">Tipo de Movimiento</label>
          <select
            className="mov-form-input"
            name="tipo"
            value={form.tipo}
            onChange={handleChange}
          >
            <option value="INGRESO">INGRESO (Compra / Recepción)</option>
            <option value="EGRESO">EGRESO (Venta / Despacho)</option>
          </select>
        </div>

        <div className="mov-form-field mov-form-field-full">
          <label className="mov-form-label">Responsable</label>
          <input
            className="mov-form-input"
            type="text"
            name="usuarioNombre"
            value={form.usuarioNombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mov-form-field mov-form-field-full">
          <label className="mov-form-label">Fecha y Hora</label>
          <input
            className="mov-form-input"
            type="datetime-local"
            name="fechaHora"
            value={form.fechaHora}
            onChange={handleChange}
          />
        </div>

        <div className="mov-form-field mov-form-field-full">
          <label className="mov-form-label">Observación</label>
          <input
            className="mov-form-input"
            type="text"
            name="observacion"
            value={form.observacion}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mov-form-actions">
        <button className="mov-form-btn-primary" type="submit">
          {movimientoSeleccionado ? 'Guardar cambios' : 'Registrar movimiento'}
        </button>

        {movimientoSeleccionado && onDelete && (
          <button
            className="mov-form-btn-delete"
            type="button"
            onClick={() => onDelete(movimientoSeleccionado.id)}
          >
            Eliminar
          </button>
        )}

        {onCancel && (
          <button className="mov-form-btn-cancel" type="button" onClick={onCancel}>
            Limpiar
          </button>
        )}
      </div>
    </form>
  );
}