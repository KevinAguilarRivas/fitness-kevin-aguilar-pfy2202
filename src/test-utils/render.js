import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client';
import App from '../App';
import { client } from '../graphql/client';
import { PlanProvider, STORAGE_KEY } from '../context/PlanContext';

// Renderiza un componente con el router, Apollo y el contexto del plan
export const renderConProviders = (ui, { ruta = '/' } = {}) =>
  render(
    <MemoryRouter initialEntries={[ruta]}>
      <ApolloProvider client={client}>
        <PlanProvider>{ui}</PlanProvider>
      </ApolloProvider>
    </MemoryRouter>
  );

// Renderiza la aplicación completa en una ruta
export const renderApp = (ruta = '/') => renderConProviders(<App />, { ruta });

// Datos de ejemplo
export const ITEM_HIIT = {
  id: 'hiit-express-Lunes',
  entrenamientoId: 'hiit-express',
  titulo: 'HIIT Express',
  categoria: 'Cardio',
  icono: '🔥',
  duracion: 20,
  dia: 'Lunes',
  completado: false,
};

export const SESIONES = [
  { codigo: 'S-1', titulo: 'HIIT Express', categoria: 'Cardio', icono: '🔥', minutos: 20, calorias: 260, fecha: '2026-12-10T15:00:00.000Z' },
  { codigo: 'S-2', titulo: 'Core y abdominales', categoria: 'Fuerza', icono: '💪', minutos: 60, calorias: 360, fecha: '2026-12-11T15:00:00.000Z' },
];

// Simula datos guardados de una visita anterior
export const guardarEnStorage = ({ plan = [], historial = [] }) =>
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ plan, historial }));

// Lee lo que la app guardó
export const leerStorage = () => JSON.parse(localStorage.getItem(STORAGE_KEY));
