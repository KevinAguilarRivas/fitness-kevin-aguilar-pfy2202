import useFetch from './useFetch';
import { listarEntrenamientos, obtenerEntrenamiento } from '../api/entrenamientosApi';

// GET /api/entrenamientos
export const useEntrenamientos = () => useFetch((signal) => listarEntrenamientos(signal), []);

// GET /api/entrenamientos/:id
export const useEntrenamiento = (id) => useFetch((signal) => obtenerEntrenamiento(id, signal), [id]);
