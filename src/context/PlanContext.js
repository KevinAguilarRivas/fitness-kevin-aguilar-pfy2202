import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { calcularAvance, crearIdPlan } from '../utils/plan';

export const STORAGE_KEY = 'nextpixel-fit-plan';

// Lee lo guardado en localStorage
const leerGuardado = () => {
  try {
    const guardado = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return {
      plan: Array.isArray(guardado?.plan) ? guardado.plan : [],
      historial: Array.isArray(guardado?.historial) ? guardado.historial : [],
    };
  } catch {
    return { plan: [], historial: [] };
  }
};

const PlanContext = createContext(null);

// Estado global del plan semanal y del historial de sesiones
export function PlanProvider({ children }) {
  const [plan, setPlan] = useState(() => leerGuardado().plan);
  const [historial, setHistorial] = useState(() => leerGuardado().historial);

  // Guardar en localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ plan, historial }));
    } catch {
      // Sin localStorage la app igual funciona
    }
  }, [plan, historial]);

  const valor = useMemo(() => {
    const estaAgendado = (entrenamientoId, dia) => plan.some((p) => p.id === crearIdPlan(entrenamientoId, dia));

    // Agrega un entrenamiento a un día. Devuelve false si ya estaba
    const agregarAlPlan = (entrenamiento, dia) => {
      if (estaAgendado(entrenamiento.id, dia)) return false;
      const { id, titulo, categoria, icono, duracion } = entrenamiento;
      setPlan((p) => [
        ...p,
        { id: crearIdPlan(id, dia), entrenamientoId: id, titulo, categoria, icono, duracion, dia, completado: false },
      ]);
      return true;
    };

    const quitarDelPlan = (idPlan) => setPlan((p) => p.filter((item) => item.id !== idPlan));

    // Guarda la sesión en el historial y marca el entrenamiento como completado
    const completarSesion = (idPlan, sesion) => {
      setHistorial((h) => [{ ...sesion, fecha: new Date().toISOString() }, ...h]);
      setPlan((p) => p.map((item) => (item.id === idPlan ? { ...item, completado: true } : item)));
    };

    // Mantiene los entrenamientos, pero los deja pendientes otra vez
    const reiniciarSemana = () => setPlan((p) => p.map((item) => ({ ...item, completado: false })));

    return {
      plan,
      historial,
      avance: calcularAvance(plan),
      agregarAlPlan,
      quitarDelPlan,
      completarSesion,
      reiniciarSemana,
    };
  }, [plan, historial]);

  return <PlanContext.Provider value={valor}>{children}</PlanContext.Provider>;
}

export function usePlan() {
  const contexto = useContext(PlanContext);
  if (!contexto) throw new Error('usePlan debe usarse dentro de <PlanProvider>');
  return contexto;
}
