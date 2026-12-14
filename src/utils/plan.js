// Constantes y cálculos del plan semanal

export const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

// Cada entrenamiento se puede agendar una vez por día
export const crearIdPlan = (entrenamientoId, dia) => `${entrenamientoId}-${dia}`;

// Avance del plan: completados, total y porcentaje
export const calcularAvance = (plan) => {
  const total = plan.length;
  const completados = plan.filter((p) => p.completado).length;
  return { total, completados, porcentaje: total === 0 ? 0 : Math.round((completados / total) * 100) };
};

// Totales del historial de sesiones
export const calcularTotales = (historial) =>
  historial.reduce(
    (acc, s) => ({
      sesiones: acc.sesiones + 1,
      minutos: acc.minutos + s.minutos,
      calorias: acc.calorias + s.calorias,
    }),
    { sesiones: 0, minutos: 0, calorias: 0 }
  );

// Minutos entrenados por categoría, de mayor a menor
export const minutosPorCategoria = (historial) => {
  const acumulado = historial.reduce((acc, s) => ({ ...acc, [s.categoria]: (acc[s.categoria] ?? 0) + s.minutos }), {});
  return Object.entries(acumulado)
    .map(([categoria, minutos]) => ({ categoria, minutos }))
    .sort((a, b) => b.minutos - a.minutos);
};

// Valida los minutos del formulario. Devuelve el mensaje de error o null
export const validarMinutos = (valor) => {
  const minutos = Number(valor);
  if (valor === '' || !Number.isInteger(minutos)) return 'Ingresa los minutos como un número entero.';
  if (minutos < 1 || minutos > 300) return 'Los minutos deben estar entre 1 y 300.';
  return null;
};

// Formatea una fecha ISO: "14 dic 2026"
export const formatoFecha = (fechaISO) =>
  new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(fechaISO));
