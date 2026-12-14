import { graphql } from 'graphql';
import { schema, rootValue } from './schema';
import { DETALLES, ENTRENAMIENTOS } from '../data/entrenamientos';

const ejecutar = (source, variableValues) => graphql({ schema, rootValue, source, variableValues });

const REGISTRAR = 'mutation ($i: SesionInput!) { registrarSesion(input: $i) { codigo minutos calorias } }';

describe('API GraphQL mock', () => {
  test('entrega los ejercicios, repeticiones y calorías de un entrenamiento', async () => {
    const { data, errors } = await ejecutar(
      '{ detalleEntrenamiento(entrenamientoId: "hiit-express") { caloriasQuemadas ejercicios { nombre repeticiones } } }'
    );
    expect(errors).toBeUndefined();
    expect(data.detalleEntrenamiento.caloriasQuemadas).toBe(260);
    expect(data.detalleEntrenamiento.ejercicios).toContainEqual({ nombre: 'Burpees', repeticiones: '10' });
  });

  test('devuelve null si el entrenamiento no tiene detalle', async () => {
    const { data } = await ejecutar('{ detalleEntrenamiento(entrenamientoId: "no-existe") { consejo } }');
    expect(data.detalleEntrenamiento).toBeNull();
  });

  test('calcula las calorías según los minutos realizados', async () => {
    const { data } = await ejecutar(REGISTRAR, { i: { entrenamientoId: 'hiit-express', minutos: 10 } });
    expect(data.registrarSesion).toMatchObject({ minutos: 10, calorias: 130 }); // Mitad del tiempo, mitad de 260
  });

  test('cada sesión tiene un código distinto', async () => {
    const variables = { i: { entrenamientoId: 'hiit-express', minutos: 10 } };
    const primera = await ejecutar(REGISTRAR, variables);
    const segunda = await ejecutar(REGISTRAR, variables);
    expect(primera.data.registrarSesion.codigo).not.toBe(segunda.data.registrarSesion.codigo);
  });

  test.each([
    [{ entrenamientoId: 'no-existe', minutos: 10 }, 'El entrenamiento no existe.'],
    [{ entrenamientoId: 'hiit-express', minutos: 0 }, 'Los minutos deben estar entre 1 y 300.'],
    [{ entrenamientoId: 'hiit-express', minutos: 301 }, 'Los minutos deben estar entre 1 y 300.'],
  ])('rechaza la sesión %o', async (input, mensaje) => {
    const { errors } = await ejecutar(REGISTRAR, { i: input });
    expect(errors[0].message).toBe(mensaje);
  });

  test('todos los entrenamientos REST tienen su detalle en GraphQL', () => {
    expect(DETALLES.map((d) => d.entrenamientoId).sort()).toEqual(ENTRENAMIENTOS.map((e) => e.id).sort());
  });
});
