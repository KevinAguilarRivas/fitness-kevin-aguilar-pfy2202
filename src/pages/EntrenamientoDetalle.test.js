import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { graphql, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { leerStorage, renderApp } from '../test-utils/render';

describe('detalle de un entrenamiento', () => {
  test('combina los datos de REST con los ejercicios y calorías de GraphQL', async () => {
    renderApp('/entrenamientos/hiit-express');
    expect(await screen.findByRole('heading', { name: 'HIIT Express' })).toBeInTheDocument(); // REST
    expect(await screen.findByTestId('calorias')).toHaveTextContent('260 kcal'); // GraphQL
    expect(screen.getByRole('row', { name: /Burpees/ })).toBeInTheDocument();
  });

  test('indica cuando no se necesita equipamiento', async () => {
    renderApp('/entrenamientos/estiramiento-completo');
    expect(await screen.findByText('Sin equipamiento')).toBeInTheDocument();
  });

  test('agrega el entrenamiento al día elegido y actualiza el contador del menú', async () => {
    renderApp('/entrenamientos/hiit-express');
    userEvent.selectOptions(await screen.findByLabelText('Día de la semana'), 'Viernes');
    userEvent.click(screen.getByRole('button', { name: 'Agregar a mi plan' }));

    expect(screen.getByText(/HIIT Express agregado al viernes/)).toBeInTheDocument();
    expect(screen.getByTestId('contador-plan')).toHaveTextContent('1');
    expect(leerStorage().plan[0]).toMatchObject({ entrenamientoId: 'hiit-express', dia: 'Viernes' });
    await screen.findByTestId('calorias');
  });

  test('avisa si el entrenamiento ya está en ese día', async () => {
    renderApp('/entrenamientos/hiit-express');
    const boton = await screen.findByRole('button', { name: 'Agregar a mi plan' });
    userEvent.click(boton);
    userEvent.click(boton);
    expect(screen.getByRole('alert')).toHaveTextContent('Ya tienes este entrenamiento el lunes.');
    expect(leerStorage().plan).toHaveLength(1);
    await screen.findByTestId('calorias');
  });

  test('muestra el error 404 si el entrenamiento no existe', async () => {
    renderApp('/entrenamientos/no-existe');
    expect(await screen.findByRole('alert')).toHaveTextContent('No existe el entrenamiento "no-existe".');
    expect(screen.getByRole('link', { name: /Volver a entrenamientos/ })).toBeInTheDocument();
  });

  test('si GraphQL falla muestra el error y se recupera al reintentar', async () => {
    server.use(
      graphql.query('DetalleEntrenamiento', () => HttpResponse.json({ errors: [{ message: 'GraphQL caído' }] }), {
        once: true,
      })
    );
    renderApp('/entrenamientos/hiit-express');
    expect(await screen.findByRole('alert')).toHaveTextContent('GraphQL caído');

    userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(await screen.findByTestId('calorias')).toHaveTextContent('260 kcal');
  });

  test('avisa si el entrenamiento no tiene ejercicios', async () => {
    server.use(
      graphql.query('DetalleEntrenamiento', () => HttpResponse.json({ data: { detalleEntrenamiento: null } }))
    );
    renderApp('/entrenamientos/hiit-express');
    expect(await screen.findByText('Este entrenamiento aún no tiene ejercicios.')).toBeInTheDocument();
  });
});
