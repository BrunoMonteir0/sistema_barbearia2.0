const API_URL = "http://localhost:3000";

export async function api(path: string, options?: RequestInit) {
    const response = await fetch(`${API_URL}${path}`, {
        headers: {
            "Content-Type": "application/json",
        },
        ...options,
    });

    if (!response.ok) {
        throw new Error("Erro na API");
    }

    return response.json();
}