import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from './Button';
import RegistrarSesion from './RegistrarSesion';
import { usePlan } from '../context/PlanContext';

// Entrenamiento agendado dentro del plan semanal
export default function PlanItem({ item }) {
  const { quitarDelPlan } = usePlan();
  const [registrando, setRegistrando] = useState(false);

  return (
    <li className={`panel !p-4 ${item.completado ? '!border-np-accent/60' : ''}`} data-testid="plan-item">
      <div className="flex flex-wrap items-center gap-4">
        <span className="text-3xl" aria-hidden="true">{item.icono}</span>
        <div className="min-w-[10rem] flex-1">
          <Link to={`/entrenamientos/${item.entrenamientoId}`} className="font-semibold hover:text-np-accent">
            {item.titulo}
          </Link>
          <p className="text-sm text-np-muted">{item.categoria} · {item.duracion} min</p>
        </div>

        {item.completado && <span className="badge-accent">✔ Completado</span>}
        {!item.completado && !registrando && (
          <Button size="sm" onClick={() => setRegistrando(true)} aria-label={`Registrar sesión de ${item.titulo}`}>
            Registrar sesión
          </Button>
        )}
        <Button
          variant="danger"
          size="sm"
          onClick={() => quitarDelPlan(item.id)}
          aria-label={`Quitar ${item.titulo} del ${item.dia.toLowerCase()}`}
        >
          ✕
        </Button>
      </div>

      {registrando && <RegistrarSesion item={item} onCerrar={() => setRegistrando(false)} />}
    </li>
  );
}
