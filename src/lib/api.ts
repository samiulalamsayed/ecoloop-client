import { authClient } from "./auth-client";

// Requests use same-origin paths (e.g. "/api/waste-requests"). The
// /api/* rewrite in next.config.ts proxies them to the backend, so
// no cross-origin fetch (and no NEXT_PUBLIC_API_URL) is needed here.

export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<T> {
    // Get JWT token from BetterAuth
    const { data, error } = await authClient.token();

    if (error || !data?.token) {
        throw new Error("Authentication token is required!");
    }

    // Prepare headers
    const headers = new Headers(options.headers);

    headers.set("Authorization", `Bearer ${data.token}`);

    if (!(options.body instanceof FormData)) {
        headers.set("Content-Type", "application/json");
    }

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