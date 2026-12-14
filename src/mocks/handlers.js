import { http, graphql, HttpResponse, delay } from 'msw';
import { graphql as ejecutarGraphQL } from 'graphql';
import { ENTRENAMIENTOS } from '../data/entrenamientos';
import { schema, rootValue } from './schema';

// Retardo para simular la red (en las pruebas unitarias no se espera)
const LATENCIA_MS = process.env.NODE_ENV === 'test' ? 0 : 500;

export const handlers = [
  // REST - entrenamientos ("*" para que funcione también en GitHub Pages)
  // GET /api/entrenamientos
  http.get('*/api/entrenamientos', async () => {
    await delay(LATENCIA_MS);
    return HttpResponse.json(ENTRENAMIENTOS);
  }),

  // GET /api/entrenamientos/:id
  http.get('*/api/entrenamientos/:id', async ({ params }) => {
    await delay(LATENCIA_MS);
    const entrenamiento = ENTRENAMIENTOS.find((e) => e.id === params.id);

    if (!entrenamiento) {
      return HttpResponse.json({ mensaje: `No existe el entrenamiento "${params.id}".` }, { status: 404 });
    }
    return HttpResponse.json(entrenamiento);
  }),

  // GraphQL - detalle y sesiones (usa el esquema de schema.js)
  graphql.operation(async ({ query, variables }) => {
    await delay(LATENCIA_MS);
    const { data, errors } = await ejecutarGraphQL({
      schema,
      source: query,
      variableValues: variables,
      rootValue,
    });

    return HttpResponse.json({
      data,
      errors: errors?.map((e) => ({ message: e.message, path: e.path })),
    });
  }),
];
