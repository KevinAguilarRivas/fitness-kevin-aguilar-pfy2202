import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import Home from './Home';
import { guardarEnStorage, ITEM_HIIT, renderConProviders, SESIONES } from '../test-utils/render';

describe('Home', () => {
  test('muestra la carga y luego 3 entrenamientos destacados', async () => {
    renderConProviders(<Home />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando entrenamientos…');
    expect(await screen.findAllByTestId('entrenamiento-card')).toHaveLength(3);
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  test('resume la actividad guardada del usuario', async () => {
    guardarEnStorage({ plan: [{ ...ITEM_HIIT, completado: true }], historial: SESIONES });
    renderConProviders(<Home />);
    const resumen = within(screen.getByRole('list', { name: 'Resumen de tu actividad' }));
    expect(resumen.getByText('100%')).toBeInTheDocument();
    expect(resumen.getByText('80')).toBeInTheDocument(); // 20 + 60 minutos
    expect(resumen.getByText('620')).toBeInTheDocument(); // 260 + 360 calorías
    await screen.findAllByTestId('entrenamiento-card');
  });

  test('si la API falla muestra el error y se recupera al reintentar', async () => {
    server.use(
      http.get('*/api/entrenamientos', () => HttpResponse.json({ mensaje: 'Servicio caído' }, { status: 500 }), {
        once: true,
      })
    );
    renderConProviders(<Home />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Servicio caído');

    userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findAllByTestId('entrenamiento-card')).toHaveLength(3);
  });
});
