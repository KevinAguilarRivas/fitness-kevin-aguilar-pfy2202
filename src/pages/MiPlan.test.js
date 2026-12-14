import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import MiPlan from './MiPlan';
import { guardarEnStorage, ITEM_HIIT, leerStorage, renderConProviders } from '../test-utils/render';

const ITEM_YOGA = {
  ...ITEM_HIIT,
  id: 'yoga-flexibilidad-Martes',
  entrenamientoId: 'yoga-flexibilidad',
  titulo: 'Yoga para flexibilidad',
  duracion: 40,
  dia: 'Martes',
};

// Abre el formulario de HIIT y escribe los minutos
const registrar = (minutos) => {
  userEvent.click(screen.getByRole('button', { name: 'Registrar sesión de HIIT Express' }));
  const campo = screen.getByLabelText('Minutos realizados');
  userEvent.clear(campo);
  if (minutos) userEvent.type(campo, minutos);
  userEvent.click(screen.getByRole('button', { name: 'Guardar sesión' }));
};

describe('Mi plan', () => {
  test('sin entrenamientos invita a explorar', () => {
    renderConProviders(<MiPlan />);
    expect(screen.getByText('Aún no tienes entrenamientos en tu plan.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explorar entrenamientos' })).toHaveAttribute('href', '/entrenamientos');
  });

  test('agrupa los entrenamientos por día en el orden de la semana', () => {
    guardarEnStorage({ plan: [ITEM_YOGA, ITEM_HIIT] });
    renderConProviders(<MiPlan />);
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual(['Lunes', 'Martes']);
    expect(within(screen.getByRole('region', { name: 'Martes' })).getByText('Yoga para flexibilidad')).toBeInTheDocument();
  });

  test('quita un entrenamiento del plan', () => {
    guardarEnStorage({ plan: [ITEM_HIIT, ITEM_YOGA] });
    renderConProviders(<MiPlan />);
    userEvent.click(screen.getByRole('button', { name: 'Quitar HIIT Express del lunes' }));
    expect(screen.queryByText('HIIT Express')).not.toBeInTheDocument();
    expect(screen.getAllByTestId('plan-item')).toHaveLength(1);
  });

  test('registra una sesión: guarda las calorías del backend y actualiza el avance', async () => {
    guardarEnStorage({ plan: [ITEM_HIIT, ITEM_YOGA] });
    renderConProviders(<MiPlan />);
    registrar('30');

    expect(screen.getByRole('button', { name: 'Guardando…' })).toBeDisabled();
    expect(await screen.findByText('✔ Completado')).toBeInTheDocument();
    expect(screen.getByTestId('avance-plan')).toHaveTextContent('1 de 2 completados (50%)');
    expect(screen.queryByLabelText('Minutos realizados')).not.toBeInTheDocument();
    expect(leerStorage().historial[0]).toMatchObject({ titulo: 'HIIT Express', minutos: 30, calorias: 390 });
  });

  test.each([
    ['', 'Ingresa los minutos como un número entero.'],
    ['500', 'Los minutos deben estar entre 1 y 300.'],
  ])('no registra la sesión con "%s" minutos', (minutos, mensaje) => {
    guardarEnStorage({ plan: [ITEM_HIIT] });
    renderConProviders(<MiPlan />);
    registrar(minutos);
    expect(screen.getByRole('alert')).toHaveTextContent(mensaje);
    expect(leerStorage().historial).toEqual([]);
  });

  test('si el backend rechaza la sesión, muestra el error y sigue pendiente', async () => {
    server.use(
      graphql.mutation('RegistrarSesion', () => HttpResponse.json({ errors: [{ message: 'No se pudo guardar' }] }))
    );
    guardarEnStorage({ plan: [ITEM_HIIT] });
    renderConProviders(<MiPlan />);
    registrar('20');
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo guardar');
    expect(screen.getByTestId('avance-plan')).toHaveTextContent('0 de 1 completados');
  });

  test('se puede cancelar el registro', () => {
    guardarEnStorage({ plan: [ITEM_HIIT] });
    renderConProviders(<MiPlan />);
    userEvent.click(screen.getByRole('button', { name: 'Registrar sesión de HIIT Express' }));
    userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
    expect(screen.queryByLabelText('Minutos realizados')).not.toBeInTheDocument();
  });

  test('comenzar una nueva semana deja los entrenamientos pendientes', async () => {
    guardarEnStorage({ plan: [{ ...ITEM_HIIT, completado: true }] });
    renderConProviders(<MiPlan />);
    userEvent.click(screen.getByRole('button', { name: 'Comenzar nueva semana' }));
    await waitFor(() => expect(screen.getByTestId('avance-plan')).toHaveTextContent('0 de 1 completados (0%)'));
    expect(screen.queryByRole('button', { name: 'Comenzar nueva semana' })).not.toBeInTheDocument();
  });
});
