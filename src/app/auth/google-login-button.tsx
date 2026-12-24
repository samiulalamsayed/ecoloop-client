"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";

export default function GoogleLoginButton() {
    const [loading, setLoading] = useState(false);

    const handleGoogleLogin = async () => {
        setLoading(true);

        try {
            const { error } = await authClient.signIn.social({
                provider: "google",
                // Current origin, not a hardcoded localhost URL, so the
                // OAuth redirect lands back on this deployment.
                callbackURL: `${window.location.origin}/auth/callback`,
            });

            if (error) {
                toast.error(error.message || "Google login failed.");
                setLoading(false);
            }
        } catch (error) {
            console.error("Google login failed:", error);

            toast.error("Unable to connect with Google. Please try again.");
            setLoading(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-gray-200 bg-white text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
        >
            <svg
                viewBox="0 0 48 48"
                className="h-5 w-5"
                aria-hidden="true"
            >
                <path
                    fill="#EA4335"
                    d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.01 13.22l7.98 6.19C11.88 13.72 17.47 9.5 24 9.5Z"
                    transform="translate(0 4)"
                />
                <path
                    fill="#4285F4"
                    d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.74 7.17l7.73 6C44.44 37.97 46.98 31.84 46.98 24.55Z"
                    transform="translate(0 -1)"
                />
                <path
                    fill="#FBBC05"
                    d="M10.53 28.59A14.4 14.4 0 0 1 9.77 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.55 10.78l7.98-6.19Z"
                    transform="translate(0 4)"
                />
                <path
                    fill="#34A853"
                    d="M24 48c6.48 0 11.93-2.13 15.91-5.81l-7.73-6c-2.14 1.45-4.87 2.31-8.18 2.31-6.53 0-12.12-4.22-14.01-10.09l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                    transform="translate(0 -4)"
                />
            </svg>

            {loading ? "Connecting..." : "Continue with Google"}
        </button>
    );
}