export const BASE_URL = 'http://192.168.3.179:5000';

let tokenActual = null;
let onSesionExpirada = null;

export function setToken(token) {
  tokenActual = token;
}

export function setOnSesionExpirada(callback) {
  onSesionExpirada = callback;
}

async function leerRespuesta(respuesta) {
  const texto = await respuesta.text();
  if (!texto) return null;

  try {
    return JSON.parse(texto);
  } catch {
    return null;
  }
}

export async function apiFetch(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };

  if (tokenActual) {
    headers.Authorization = 'Bearer ${tokenActual}';
  }

  const respuesta = await fetch('${BASE_URL}/api${path}', {
    ...options,
    headers,
  });

  if (respuesta.status === 401 && onSesionExpirada) {
    onSesionExpirada();
  }

  const data = await leerRespuesta(respuesta);

  if (!respuesta.ok) {
    const mensaje = data?.mensaje || data?.error || 'Ocurrió un error inesperado';
    throw new Error(mensaje);
  }

  return data;
}

export async function apiFetchFormData(path, formData) {
  const headers = {};

  if (tokenActual) {
    headers.Authorization = 'Bearer ${tokenActual}';
  }

  const respuesta = await fetch('${BASE_URL}/api${path}', {
    method: 'POST',
    headers,
    body: formData,
  });

  const data = await leerRespuesta(respuesta);

  if (!respuesta.ok) {
    throw new Error(
      data?.mensaje || data?.error || 'Error al subir el archivo'
    );
  }

  return data;
}