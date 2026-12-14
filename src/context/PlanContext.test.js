import { act, render, renderHook, screen } from '@testing-library/react';
import { PlanProvider, STORAGE_KEY, usePlan } from './PlanContext';
import { guardarEnStorage, ITEM_HIIT, leerStorage, SESIONES } from '../test-utils/render';

const HIIT = { id: 'hiit-express', titulo: 'HIIT Express', categoria: 'Cardio', icono: '🔥', duracion: 20 };

const montar = () => renderHook(() => usePlan(), { wrapper: PlanProvider }).result;

describe('PlanContext', () => {
  test('agrega un entrenamiento al plan y lo guarda en localStorage', () => {
    const result = montar();
    act(() => {
      result.current.agregarAlPlan(HIIT, 'Lunes');
    });
    expect(result.current.plan).toEqual([ITEM_HIIT]);
    expect(leerStorage().plan).toEqual([ITEM_HIIT]);
  });

  test('no permite repetir un entrenamiento el mismo día, pero sí en otro', () => {
    guardarEnStorage({ plan: [ITEM_HIIT] });
    const result = montar();
    let repetido;
    let otroDia;
    act(() => {
      repetido = result.current.agregarAlPlan(HIIT, 'Lunes');
      otroDia = result.current.agregarAlPlan(HIIT, 'Martes');
    });
    expect(repetido).toBe(false);
    expect(otroDia).toBe(true);
    expect(result.current.plan).toHaveLength(2);
  });

  test('quita un entrenamiento del plan', () => {
    guardarEnStorage({ plan: [ITEM_HIIT] });
    const result = montar();
    act(() => result.current.quitarDelPlan(ITEM_HIIT.id));
    expect(result.current.plan).toEqual([]);
  });

  test('completar una sesión actualiza el avance y el historial', () => {
    guardarEnStorage({ plan: [ITEM_HIIT, { ...ITEM_HIIT, id: 'otro' }] });
    const result = montar();
    act(() => result.current.completarSesion(ITEM_HIIT.id, { codigo: 'S-9', minutos: 20, calorias: 260 }));
    expect(result.current.avance).toEqual({ total: 2, completados: 1, porcentaje: 50 });
    expect(result.current.historial[0]).toMatchObject({ codigo: 'S-9', fecha: expect.any(String) });
  });

  test('reiniciar la semana deja todo pendiente y conserva el historial', () => {
    guardarEnStorage({ plan: [{ ...ITEM_HIIT, completado: true }], historial: SESIONES });
    const result = montar();
    act(() => result.current.reiniciarSemana());
    expect(result.current.avance.completados).toBe(0);
    expect(result.current.historial).toHaveLength(2);
  });

  test.each(['{json malo', '{"plan":"texto","historial":5}', 'null'])(
    'parte vacío si localStorage tiene datos inválidos: %s',
    (guardado) => {
      localStorage.setItem(STORAGE_KEY, guardado);
      const result = montar();
      expect(result.current.plan).toEqual([]);
      expect(result.current.historial).toEqual([]);
    }
  );

  test('funciona aunque no se pueda escribir en localStorage', () => {
    const espia = jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Sin espacio');
    });
    render(<PlanProvider>contenido</PlanProvider>);
    expect(screen.getByText('contenido')).toBeInTheDocument();
    espia.mockRestore();
  });

  test('usePlan fuera del provider lanza un error claro', () => {
    const espia = jest.spyOn(console, 'error').mockImplementation(() => {}); // React también lo muestra en consola
    expect(() => renderHook(() => usePlan())).toThrow('usePlan debe usarse dentro de <PlanProvider>');
    espia.mockRestore();
  });
});
