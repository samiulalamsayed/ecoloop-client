"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { getDashboardPath } from "@/lib/auth-redirect";

export default function AuthCallbackPage() {
    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();

    useEffect(() => {
        if (isPending) return;

        if (!session) {
            router.replace("/sign-in");
            return;
        }

        const role = (
            session.user as { role?: string }
        ).role;

        router.replace(getDashboardPath(role));
        router.refresh();
    }, [session, isPending, router]);

    return (
        <main className="flex min-h-[60vh] flex-1 items-center justify-center">
            <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-100 border-t-green-600" />

                <p className="mt-4 text-sm font-medium text-gray-600">
                    Completing authentication...
                </p>
            </div>
        </main>
    );
}