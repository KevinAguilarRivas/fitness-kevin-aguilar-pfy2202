import { gql } from '@apollo/client';

// Ejercicios, repeticiones y calorías de un entrenamiento
export const DETALLE_ENTRENAMIENTO = gql`
  query DetalleEntrenamiento($id: ID!) {
    detalleEntrenamiento(entrenamientoId: $id) {
      entrenamientoId
      caloriasQuemadas
      equipamiento
      consejo
      ejercicios {
        nombre
        musculo
        series
        repeticiones
        descanso
      }
    }
  }
`;

// Registrar una sesión realizada (el backend calcula las calorías)
export const REGISTRAR_SESION = gql`
  mutation RegistrarSesion($input: SesionInput!) {
    registrarSesion(input: $input) {
      codigo
      entrenamientoId
      minutos
      calorias
    }
  }
`;
