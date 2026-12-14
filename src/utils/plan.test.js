import { calcularAvance, calcularTotales, crearIdPlan, formatoFecha, minutosPorCategoria, validarMinutos } from './plan';

describe('cálculos del plan', () => {
  test('crea un id único por entrenamiento y día', () => {
    expect(crearIdPlan('hiit-express', 'Lunes')).toBe('hiit-express-Lunes');
  });

  test('calcula el avance con porcentaje redondeado', () => {
    const plan = [{ completado: true }, { completado: false }, { completado: false }];
    expect(calcularAvance(plan)).toEqual({ total: 3, completados: 1, porcentaje: 33 });
  });

  test('un plan vacío tiene 0% de avance', () => {
    expect(calcularAvance([])).toEqual({ total: 0, completados: 0, porcentaje: 0 });
  });

  test('suma sesiones, minutos y calorías del historial', () => {
    const historial = [{ minutos: 20, calorias: 260 }, { minutos: 10, calorias: 100 }];
    expect(calcularTotales(historial)).toEqual({ sesiones: 2, minutos: 30, calorias: 360 });
  });

  test('agrupa los minutos por categoría de mayor a menor', () => {
    const historial = [
      { categoria: 'Cardio', minutos: 10 },
      { categoria: 'Fuerza', minutos: 45 },
      { categoria: 'Cardio', minutos: 15 },
    ];
    expect(minutosPorCategoria(historial)).toEqual([
      { categoria: 'Fuerza', minutos: 45 },
      { categoria: 'Cardio', minutos: 25 },
    ]);
  });

  test('formatea la fecha en español', () => {
    expect(formatoFecha('2026-12-14T15:00:00.000Z')).toMatch(/14.*dic.*2026/);
  });
});

describe('validarMinutos', () => {
  test.each(['1', '45', '300'])('acepta %s minutos', (valor) => {
    expect(validarMinutos(valor)).toBeNull();
  });

  test.each(['', '10.5', 'abc'])('rechaza "%s" porque no es un número entero', (valor) => {
    expect(validarMinutos(valor)).toMatch(/número entero/);
  });

  test.each(['0', '-5', '301'])('rechaza %s porque está fuera de rango', (valor) => {
    expect(validarMinutos(valor)).toMatch(/entre 1 y 300/);
  });
});
