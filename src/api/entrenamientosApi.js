// Peticiones a la API REST de entrenamientos
const BASE_URL = `${process.env.PUBLIC_URL}/api`;

async function obtenerJSON(url, signal) {
  const respuesta = await fetch(url, { signal, headers: { Accept: 'application/json' } });
  if (!respuesta.ok) {
    const cuerpo = await respuesta.json().catch(() => ({}));
    throw new Error(cuerpo.mensaje ?? `Error ${respuesta.status} al consultar la API.`);
  }
  return respuesta.json();
}

// GET /api/entrenamientos
export const listarEntrenamientos = (signal) => obtenerJSON(`${BASE_URL}/entrenamientos`, signal);

// GET /api/entrenamientos/:id
export const obtenerEntrenamiento = (id, signal) =>
  obtenerJSON(`${BASE_URL}/entrenamientos/${encodeURIComponent(id)}`, signal);
