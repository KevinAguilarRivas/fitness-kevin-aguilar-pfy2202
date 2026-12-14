import { screen, within } from '@testing-library/react';
import Progreso from './Progreso';
import { guardarEnStorage, renderConProviders, SESIONES } from '../test-utils/render';

describe('Progreso', () => {
  test('sin sesiones muestra el estado vacío', () => {
    renderConProviders(<Progreso />);
    expect(screen.getByText('Aún no registras sesiones.')).toBeInTheDocument();
  });

  test('muestra los totales de sesiones, minutos y calorías', () => {
    guardarEnStorage({ historial: SESIONES });
    renderConProviders(<Progreso />);
    expect(screen.getByTestId('total-sesiones')).toHaveTextContent('2');
    expect(screen.getByTestId('total-minutos')).toHaveTextContent('80');
    expect(screen.getByTestId('total-calorias')).toHaveTextContent('620 kcal');
  });

  test('muestra el porcentaje de minutos por categoría', () => {
    guardarEnStorage({ historial: SESIONES });
    renderConProviders(<Progreso />);
    expect(screen.getByRole('progressbar', { name: 'Minutos de Fuerza' })).toHaveAttribute('aria-valuenow', '75');
    expect(screen.getByRole('progressbar', { name: 'Minutos de Cardio' })).toHaveAttribute('aria-valuenow', '25');
  });

  test('lista el historial de sesiones', () => {
    guardarEnStorage({ historial: SESIONES });
    renderConProviders(<Progreso />);
    const historial = within(screen.getByRole('list', { name: 'Historial de sesiones' }));
    expect(historial.getAllByRole('listitem')).toHaveLength(2);
    expect(historial.getByText('20 min · 260 kcal')).toBeInTheDocument();
  });
});
