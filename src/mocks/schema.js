import { buildSchema } from 'graphql';
import { DETALLES, ENTRENAMIENTOS } from '../data/entrenamientos';

// Esquema de la API GraphQL mock
export const schema = buildSchema(`
  type Ejercicio {
    nombre: String!
    musculo: String!
    series: Int!
    repeticiones: String!
    descanso: Int!
  }

  type DetalleEntrenamiento {
    entrenamientoId: ID!
    caloriasQuemadas: Int!
    equipamiento: [String!]!
    consejo: String!
    ejercicios: [Ejercicio!]!
  }

  type Sesion {
    codigo: ID!
    entrenamientoId: ID!
    minutos: Int!
    calorias: Int!
  }

  input SesionInput {
    entrenamientoId: ID!
    minutos: Int!
  }

  type Query {
    detalleEntrenamiento(entrenamientoId: ID!): DetalleEntrenamiento
  }

  type Mutation {
    registrarSesion(input: SesionInput!): Sesion!
  }
`);

let correlativo = 0;

const buscarDetalle = (id) => DETALLES.find((d) => d.entrenamientoId === id) ?? null;

// Resolvers
export const rootValue = {
  detalleEntrenamiento: ({ entrenamientoId }) => buscarDetalle(entrenamientoId),

  registrarSesion: ({ input }) => {
    const { entrenamientoId, minutos } = input;
    const entrenamiento = ENTRENAMIENTOS.find((e) => e.id === entrenamientoId);

    if (!entrenamiento) throw new Error('El entrenamiento no existe.');
    if (minutos < 1 || minutos > 300) throw new Error('Los minutos deben estar entre 1 y 300.');

    // Calorías proporcionales al tiempo entrenado
    const { caloriasQuemadas } = buscarDetalle(entrenamientoId);
    const calorias = Math.round((caloriasQuemadas * minutos) / entrenamiento.duracion);

    // La fecha evita códigos repetidos al recargar la página
    correlativo += 1;
    return { codigo: `NPF-${Date.now()}-${correlativo}`, entrenamientoId, minutos, calorias };
  },
};
