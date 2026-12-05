const BASE_URL = 'https://equiposfutbol-api.onrender.com';

const ESPERA_MS = 90000;

async function pedir(ruta, opciones = {}) {
  const control = new AbortController();
  const temporizador = setTimeout(() => control.abort(), ESPERA_MS);

  try {
    const respuesta = await fetch(BASE_URL + ruta, {
      ...opciones,
      signal: control.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(opciones.headers || {}),
      },
    });

    const texto = await respuesta.text();
    let datos = null;
    if (texto) {
      try {
        datos = JSON.parse(texto);
      } catch (e) {
        datos = { mensaje: texto };
      }
    }

    if (!respuesta.ok) {
      const detalle = datos?.mensaje || datos?.message || `Error ${respuesta.status}`;
      const error = new Error(detalle);
      error.status = respuesta.status;
      throw error;
    }

    return datos;
  } catch (e) {
    if (e.name === 'AbortError') {
      throw new Error('El servidor no respondio a tiempo');
    }
    throw e;
  } finally {
    clearTimeout(temporizador);
  }
}

export const login = (username, password) =>
  pedir('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });

export const recuperarClave = (email) =>
  pedir('/api/v1/auth/recuperar-clave', {
    method: 'POST',
    body: JSON.stringify({ email }),
  });

export const listarEquipos = () => pedir('/api/v1/equipos');

export const crearEquipo = (equipo) =>
  pedir('/api/v1/equipos', { method: 'POST', body: JSON.stringify(equipo) });

export const actualizarEquipo = (id, equipo) =>
  pedir(`/api/v1/equipos/${id}`, { method: 'PUT', body: JSON.stringify(equipo) });

export const eliminarEquipo = (id) =>
  pedir(`/api/v1/equipos/${id}`, { method: 'DELETE' });

export const equiposPorPais = (pais) =>
  pedir(`/api/v1/equipos/reportes/por-pais?pais=${encodeURIComponent(pais)}`);

export const equiposPorRendimiento = (minimoGoles) =>
  pedir(`/api/v1/equipos/reportes/por-rendimiento?minimoGoles=${minimoGoles}`);

export const listarUsuarios = () => pedir('/api/v1/users');

export const crearUsuario = (usuario) =>
  pedir('/api/v1/users', { method: 'POST', body: JSON.stringify(usuario) });

export const actualizarUsuario = (id, usuario) =>
  pedir(`/api/v1/users/${id}`, { method: 'PUT', body: JSON.stringify(usuario) });

export const eliminarUsuario = (id) =>
  pedir(`/api/v1/users/${id}`, { method: 'DELETE' });

export const usuariosPorNombre = (fragmento) =>
  pedir(`/api/v1/users/reportes/por-nombre?fragmento=${encodeURIComponent(fragmento)}`);

export const usuariosPorFecha = (desde, hasta) =>
  pedir(
    `/api/v1/users/reportes/por-fecha?desde=${desde}T00:00:00Z&hasta=${hasta}T23:59:59Z`
  );