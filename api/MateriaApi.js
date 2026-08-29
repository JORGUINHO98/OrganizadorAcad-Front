import { apiFetch } from "./client";

export async function getMaterias() {
    return apiFetch("/materias");
}

export async function getMateriaById(id) {
    return apiFetch(`/materias/${id}`);
}

export async function crearMateria(nombre) {
    return apiFetch("/materias", {
        method: "POST",
        body: JSON.stringify({ nombre }),
    });
}

export async function actualizarMateria(id, nombre) {
    return apiFetch(`/materias/${id}`, {
        method: "PUT",
        body: JSON.stringify({ nombre }),
    });
}

export async function eliminarMateria(id) {
    return apiFetch(`/materias/${id}`, { method: "DELETE" });
}

export async function inscribirEstudiante(materiaId, estudianteId) {
    return apiFetch(`/materias/${materiaId}/estudiantes`, {
        method: "POST",
        body: JSON.stringify({ estudianteId }),
    });
}

export async function quitarEstudiante(materiaId, estudianteId) {
    return apiFetch(`/materias/${materiaId}/estudiantes/${estudianteId}`, {
        method: "DELETE",
    });
}
