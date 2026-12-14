import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderApp } from './test-utils/render';

describe('navegación de la aplicación', () => {
  test('se puede ir desde el inicio a los entrenamientos con el menú', async () => {
    renderApp('/');
    const menu = screen.getByRole('navigation', { name: 'Navegación principal' });
    userEvent.click(within(menu).getByRole('link', { name: 'Entrenamientos' }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Entrenamientos' })).toBeInTheDocument();
  });

  test('el menú móvil se abre y se cierra al cambiar de página', async () => {
    renderApp('/');
    const boton = screen.getByRole('button', { name: 'Abrir menú de navegación' });
    expect(boton).toHaveAttribute('aria-expanded', 'false');

    userEvent.click(boton);
    expect(boton).toHaveAttribute('aria-expanded', 'true');

    // Con el menú abierto el enlace está dos veces: escritorio y móvil
    const menu = screen.getByRole('navigation', { name: 'Navegación principal' });
    userEvent.click(within(menu).getAllByRole('link', { name: 'Progreso' })[1]);
    expect(await screen.findByRole('heading', { level: 1, name: 'Progreso' })).toBeInTheDocument();
    await waitFor(() => expect(boton).toHaveAttribute('aria-expanded', 'false'));
  });

  test('una ruta que no existe muestra la página 404', async () => {
    renderApp('/ruta-inventada');
    expect(await screen.findByText('La página que buscas no existe.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/');
  });
});
