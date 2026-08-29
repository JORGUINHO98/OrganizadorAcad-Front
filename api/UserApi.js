import { apiFetch } from "./client";

export async function buscarEstudiantes(query) {
    return apiFetch(`/users/buscar?q=${encodeURIComponent(query)}`);
}
