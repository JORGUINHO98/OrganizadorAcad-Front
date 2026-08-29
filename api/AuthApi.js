import { apiFetch } from "./client";

export async function login(email, password) {
    return apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
    });
}

export async function register({ username, email, password, rolId, ci }) {
    return apiFetch("/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, email, password, rolId, ci }),
    });
}
