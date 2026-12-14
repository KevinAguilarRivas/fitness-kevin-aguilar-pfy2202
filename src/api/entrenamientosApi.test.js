import { http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { listarEntrenamientos, obtenerEntrenamiento } from './entrenamientosApi';

describe('API REST de entrenamientos', () => {
  test('lista los entrenamientos con título, duración y categoría', async () => {
    const lista = await listarEntrenamientos();
    expect(lista).toHaveLength(9);
    expect(lista[0]).toMatchObject({ titulo: 'HIIT Express', duracion: 20, categoria: 'Cardio' });
  });

  test('obtiene un entrenamiento por id', async () => {
    expect((await obtenerEntrenamiento('yoga-flexibilidad')).titulo).toBe('Yoga para flexibilidad');
  });

  test('entrega el mensaje del backend cuando responde 404', async () => {
    await expect(obtenerEntrenamiento('no-existe')).rejects.toThrow('No existe el entrenamiento "no-existe".');
  });

  test('entrega un mensaje genérico si el error no trae JSON', async () => {
    server.use(http.get('*/api/entrenamientos', () => new HttpResponse('Caído', { status: 503 })));
    await expect(listarEntrenamientos()).rejects.toThrow('Error 503 al consultar la API.');
  });
});
