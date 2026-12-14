import { useState } from 'react';
import Button from './Button';
import { usePlan } from '../context/PlanContext';
import { DIAS } from '../utils/plan';

// Formulario para agendar un entrenamiento en un día de la semana
export default function AgregarAlPlan({ entrenamiento }) {
  const { agregarAlPlan } = usePlan();
  const [dia, setDia] = useState(DIAS[0]);
  const [mensaje, setMensaje] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const agregado = agregarAlPlan(entrenamiento, dia);
    setMensaje(
      agregado
        ? { ok: true, texto: `${entrenamiento.titulo} agregado al ${dia.toLowerCase()}.` }
        : { ok: false, texto: `Ya tienes este entrenamiento el ${dia.toLowerCase()}.` }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 border-t border-np-border pt-6">
      <label htmlFor="dia" className="form-label">Día de la semana</label>
      <div className="flex flex-wrap gap-3">
        <select id="dia" className="form-input !w-auto" value={dia} onChange={(e) => setDia(e.target.value)}>
          {DIAS.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <Button type="submit">Agregar a mi plan</Button>
      </div>

      {mensaje?.ok && (
        <div className="alert-ok mt-4" role="status">
          ✔ {mensaje.texto}
          <Button to="/mi-plan" variant="secondary" size="sm">Ir a Mi plan</Button>
        </div>
      )}
      {mensaje && !mensaje.ok && <p className="form-error" role="alert">{mensaje.texto}</p>}
    </form>
  );
}
