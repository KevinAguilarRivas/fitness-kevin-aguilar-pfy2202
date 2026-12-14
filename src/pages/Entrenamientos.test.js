import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import Entrenamientos from './Entrenamientos';
import { renderConProviders } from '../test-utils/render';

// Espera a que lleguen los datos del mock
const montar = async () => {
  renderConProviders(<Entrenamientos />);
  await screen.findAllByTestId('entrenamiento-card');
};

const buscador = () => screen.getByLabelText('Buscar por nombre o nivel');

describe('listado de entrenamientos', () => {
  test('lista todos los entrenamientos de la API REST', async () => {
    await montar();
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(9);
    expect(screen.getByTestId('resultado-filtro')).toHaveTextContent('Mostrando 9 de 9 entrenamientos');
  });

  test('filtra por categoría con las píldoras', async () => {
    await montar();
    userEvent.click(screen.getByRole('button', { name: /Flexibilidad/ }));
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(2);
    expect(screen.getByRole('button', { name: /Flexibilidad/ })).toHaveAttribute('aria-pressed', 'true');
  });

  test('filtra por categoría con el selector móvil', async () => {
    await montar();
    userEvent.selectOptions(screen.getByLabelText('Categoría'), 'Funcional');
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Circuito funcional' })).toBeInTheDocument();
  });

  test('busca por nombre sin distinguir mayúsculas y permite limpiar', async () => {
    await montar();
    userEvent.type(buscador(), 'YOGA');
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(1);

    userEvent.click(screen.getByRole('button', { name: 'Limpiar' }));
    expect(buscador()).toHaveValue('');
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(9);
  });

  test('combina la búsqueda por nivel con la categoría', async () => {
    await montar();
    userEvent.click(screen.getByRole('button', { name: /Fuerza/ }));
    userEvent.type(buscador(), 'avanzado');
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Piernas y glúteos' })).toBeInTheDocument();
  });

  test('sin resultados muestra un aviso y permite quitar los filtros', async () => {
    await montar();
    userEvent.type(buscador(), 'natación');
    expect(screen.getByText('No hay entrenamientos que coincidan con el filtro.')).toBeInTheDocument();

    userEvent.click(screen.getByRole('button', { name: 'Quitar filtros' }));
    expect(screen.getAllByTestId('entrenamiento-card')).toHaveLength(9);
  });

  test('muestra un mensaje de error cuando la API falla', async () => {
    server.use(http.get('*/api/entrenamientos', () => HttpResponse.json({}, { status: 500 })));
    renderConProviders(<Entrenamientos />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Error 500 al consultar la API.');
    expect(screen.queryByTestId('entrenamiento-card')).not.toBeInTheDocument();
  });
});
