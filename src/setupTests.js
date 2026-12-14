// Agrega comprobaciones para el DOM, por ejemplo toBeInTheDocument()
import '@testing-library/jest-dom';
import { configure } from '@testing-library/react';
import { server } from './mocks/server';
import { client } from './graphql/client';

// Margen para la carga diferida de las páginas en equipos lentos
configure({ asyncUtilTimeout: 4000 });

// MSW responde todas las peticiones; si una no tiene handler, la prueba falla
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }));

beforeEach(() => {
  window.scrollTo = () => {}; // Jsdom no implementa scrollTo
});

// Cada prueba parte limpia: sin handlers extra, sin caché de Apollo y sin datos guardados
afterEach(async () => {
  server.resetHandlers();
  await client.clearStore();
  localStorage.clear();
});

afterAll(() => server.close());
