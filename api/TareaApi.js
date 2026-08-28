import { Platform } from 'react-native';
import { apiFetch, apiFetchFormData } from './client';

export async function getTareas({ materiaId, completada, prioridad } = {}) {
  const params = new URLSearchParams();
  if (materiaId) params.append('materiaId', materiaId);
  if (completada !== undefined) params.append('completada', completada);
  if (prioridad) params.append('prioridad', prioridad);
  const query = params.toString() ? '?' + params.toString() : '';
  return apiFetch('/tareas' + query);
}

export async function getTareasPendientes({ materiaId } = {}) {
  const query = materiaId ? '?materiaId=' + materiaId : '';
  return apiFetch('/tareas/pendientes' + query);
}

export async function crearTarea(materiaId, payload) {
  return apiFetch('/tareas/' + materiaId, {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export async function actualizarTarea(materiaId, tareaId, payload) {
  return apiFetch('/tareas/' + materiaId + '/' + tareaId, {
    method: 'PUT',
    body: JSON.stringify(payload),
  });
}

export async function eliminarTarea(materiaId, tareaId) {
  return apiFetch('/tareas/' + materiaId + '/' + tareaId, { method: 'DELETE' });
}

export async function toggleCompletada(materiaId, tareaId) {
  return apiFetch('/tareas/' + materiaId + '/' + tareaId + '/completar', { method: 'PATCH' });
}

// file = el "asset" que devuelve expo-document-picker: { uri, name, mimeType, size, file? }
// En web, DocumentPicker también incluye "file" (el File real del navegador) —
// hay que usar ESE objeto en el FormData, el {uri,name,type} de React Native
// no sirve en web porque "uri" ahí es un blob: URL, no un archivo real.
export async function subirAdjunto(materiaId, tareaId, file) {
  const formData = new FormData();

  if (Platform.OS === 'web' && file.file) {
    // Web: usar el File real del navegador
    formData.append('archivo', file.file, file.name);
  } else {
    // Android / iOS: el objeto especial que React Native sabe convertir en archivo real
    formData.append('archivo', {
      uri: file.uri,
      name: file.name,
      type: file.mimeType || 'application/pdf',
    });
  }

  return apiFetchFormData('/tareas/' + materiaId + '/' + tareaId + '/adjunto', formData);
}

export async function eliminarAdjunto(materiaId, tareaId) {
  return apiFetch('/tareas/' + materiaId + '/' + tareaId + '/adjunto', { method: 'DELETE' });
}
