import { apiFetch } from "./client";

export async function getRoles() {
    return apiFetch("/roles");
}

export async function postRol(nombre, descripcion = "") {
    return apiFetch("/roles", {
        method: "POST",
        body: JSON.stringify({ nombre, descripcion }),
    });
}
