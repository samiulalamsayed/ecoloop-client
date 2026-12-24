import { createAuthClient } from "better-auth/react";
import {
    inferAdditionalFields,
    jwtClient,
} from "better-auth/client/plugins";

export const authClient = createAuthClient({
    // No baseURL: Better Auth resolves this to
    // `${window.location.origin}/api/auth`, i.e. this origin. The
    // /api/* rewrite in next.config.ts proxies those requests to the
    // backend, so the session cookie is set on the client domain.
    // Pointing baseURL directly at the backend origin puts the cookie
    // on the backend domain (SameSite=Lax), after which the browser
    // never sends it back cross-site and sign-in appears to "succeed"
    // (toast) but no session exists on the client.

    plugins: [
        inferAdditionalFields({
            user: {
                phoneNumber: {
                    type: "string",
                    required: false,
                },
            },
        }),

        jwtClient(),
    ],

    fetchOptions: {
        credentials: "include",
    },
});
