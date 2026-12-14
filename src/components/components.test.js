import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BarraProgreso from './BarraProgreso';
import Button from './Button';
import EjerciciosTable from './EjerciciosTable';
import EntrenamientoCard from './EntrenamientoCard';
import ErrorMensaje from './ErrorMensaje';
import Loader from './Loader';
import { ENTRENAMIENTOS } from '../data/entrenamientos';
import { renderConProviders } from '../test-utils/render';

describe('Button', () => {
  test('ejecuta onClick al hacer clic', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Guardar</Button>);
    userEvent.click(screen.getByRole('button', { name: 'Guardar' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test('con la prop "to" se muestra como enlace', () => {
    renderConProviders(<Button to="/mi-plan">Mi plan</Button>);
    expect(screen.getByRole('link', { name: 'Mi plan' })).toHaveAttribute('href', '/mi-plan');
  });
});

describe('EntrenamientoCard', () => {
  test('muestra título, duración, categoría y enlace al detalle', () => {
    renderConProviders(<EntrenamientoCard entrenamiento={ENTRENAMIENTOS[0]} />);
    expect(screen.getByRole('heading', { name: 'HIIT Express' })).toBeInTheDocument();
    expect(screen.getByText(/20 min/)).toBeInTheDocument();
    expect(screen.getByText('Cardio')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Ver detalle de HIIT Express' })).toHaveAttribute(
      'href',
      '/entrenamientos/hiit-express'
    );
  });
});

describe('EjerciciosTable', () => {
  test('muestra series, repeticiones y descanso de cada ejercicio', () => {
    render(
      <EjerciciosTable
        ejercicios={[
          { nombre: 'Burpees', musculo: 'Cuerpo completo', series: 4, repeticiones: '10', descanso: 30 },
          { nombre: 'Trote', musculo: 'Piernas', series: 1, repeticiones: '5 minutos', descanso: 0 },
        ]}
      />
    );
    expect(screen.getByRole('row', { name: 'Burpees Cuerpo completo 4 10 30 s' })).toBeInTheDocument();
    expect(screen.getByRole('row', { name: 'Trote Piernas 1 5 minutos Sin descanso' })).toBeInTheDocument();
  });
});

describe('mensajes de estado', () => {
  test('ErrorMensaje muestra el error y permite reintentar', () => {
    const onReintentar = jest.fn();
    render(<ErrorMensaje error={new Error('Sin conexión')} onReintentar={onReintentar} />);
    expect(screen.getByRole('alert')).toHaveTextContent('Sin conexión');
    userEvent.click(screen.getByRole('button', { name: 'Reintentar' }));
    expect(onReintentar).toHaveBeenCalledTimes(1);
  });

  test('ErrorMensaje no muestra el botón si no se puede reintentar', () => {
    render(<ErrorMensaje error="Falló" />);
    expect(screen.getByText('Falló')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  test('Loader muestra el texto de carga', () => {
    render(<Loader />);
    expect(screen.getByRole('status')).toHaveTextContent('Cargando…');
  });

  test('BarraProgreso informa el porcentaje', () => {
    render(<BarraProgreso porcentaje={40} etiqueta="Avance" />);
    expect(screen.getByRole('progressbar', { name: 'Avance' })).toHaveAttribute('aria-valuenow', '40');
  });
});
