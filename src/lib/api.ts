import { authClient } from "./auth-client";

// Requests use same-origin paths (e.g. "/api/waste-requests").
// The /api/* rewrite in next.config.ts proxies them to the backend.

async function getAuthHeaders(options: RequestInit = {}) {
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Authentication token is required!");
    }

    const headers = new Headers(options.headers);

    headers.set("Authorization", `Bearer ${data.token}`);

    if (
        options.body &&
        !(options.body instanceof FormData) &&
        !headers.has("Content-Type")
    ) {
        headers.set("Content-Type", "application/json");
    }

    return headers;
}

// Regular JSON API requests
export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const headers = await getAuthHeaders(options);

    const response = await fetch(endpoint, {
        ...options,
        credentials: "include",
        headers,
        cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(
            result.message || "Something went wrong with the API request."
        );
    }

    return result as T;
}

// Public JSON requests (no authentication required).
// Use for endpoints that must work for logged-out visitors
// (e.g. /api/waste-categories on /services and /waste-categories).
// Protected endpoints must keep using apiRequest above.
export async function publicRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    const headers = new Headers(options.headers);

    if (
        options.body &&
        !(options.body instanceof FormData) &&
        !headers.has("Content-Type")
    ) {
        headers.set("Content-Type", "application/json");
    }

    const response = await fetch(endpoint, {
        ...options,
        credentials: "include",
        headers,
        cache: options.cache ?? "no-store",
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(
            result?.message || "Something went wrong with the API request."
        );
    }

    return result as T;
}

// Binary/file download requests (PDF, images, etc.)
export async function apiDownload(
    endpoint: string,
    options: RequestInit = {}
): Promise<Blob> {
    const headers = await getAuthHeaders(options);

    const response = await fetch(endpoint, {
        ...options,
        credentials: "include",
        headers,
        cache: "no-store",
    });

    if (!response.ok) {
        let message = "Failed to download the file.";

        try {
            const contentType = response.headers.get("content-type");

            if (contentType?.includes("application/json")) {
                const result = await response.json();
                message = result.message || message;
            } else {
                const result = await response.text();

                if (result) {
                    message = result;
                }
            }
        } catch {
            // Keep the default error message.
        }

        throw new Error(message);
    }

    return response.blob();
}