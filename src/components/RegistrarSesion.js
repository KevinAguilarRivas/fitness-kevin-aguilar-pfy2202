import { useState } from 'react';
import { useMutation } from '@apollo/client';
import Button from './Button';
import { usePlan } from '../context/PlanContext';
import { REGISTRAR_SESION } from '../graphql/queries';
import { validarMinutos } from '../utils/plan';

// Formulario para registrar los minutos realizados de un entrenamiento del plan
export default function RegistrarSesion({ item, onCerrar }) {
  const { completarSesion } = usePlan();
  const [minutos, setMinutos] = useState(String(item.duracion));
  const [errorMinutos, setErrorMinutos] = useState(null);
  const [registrarSesion, { loading, error }] = useMutation(REGISTRAR_SESION);

  const idCampo = `minutos-${item.id}`;
  const mensajeError = errorMinutos ?? error?.message;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errorValidacion = validarMinutos(minutos);
    setErrorMinutos(errorValidacion);
    if (errorValidacion) return;

    try {
      const { data } = await registrarSesion({
        variables: { input: { entrenamientoId: item.entrenamientoId, minutos: Number(minutos) } },
      });
      const { codigo, calorias } = data.registrarSesion;
      completarSesion(item.id, {
        codigo,
        calorias,
        minutos: Number(minutos),
        titulo: item.titulo,
        categoria: item.categoria,
        icono: item.icono,
      });
      onCerrar();
    } catch {
      // El error se muestra en el formulario
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-4 border-t border-np-border pt-4">
      <label htmlFor={idCampo} className="form-label">Minutos realizados</label>
      <div className="flex flex-wrap gap-2">
        <input
          id={idCampo}
          type="number"
          min="1"
          max="300"
          className="form-input !w-28"
          value={minutos}
          onChange={(e) => setMinutos(e.target.value)}
          aria-invalid={Boolean(mensajeError)}
        />
        <Button type="submit" disabled={loading}>{loading ? 'Guardando…' : 'Guardar sesión'}</Button>
        <Button variant="secondary" onClick={onCerrar} disabled={loading}>Cancelar</Button>
      </div>
      {mensajeError && <p className="form-error" role="alert">{mensajeError}</p>}
    </form>
  );
}
