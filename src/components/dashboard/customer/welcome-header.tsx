"use client";

import { authClient } from "@/lib/auth-client";
import { Leaf } from "lucide-react";

export default function WelcomeHeader() {
    const { data: session, isPending } = authClient.useSession();

    const userName = session?.user?.name || "Customer";

    return (
        <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-green-700 to-emerald-500 p-6 text-white shadow-lg shadow-green-900/10 sm:p-8 lg:p-10">
            <div className="relative z-10 max-w-2xl">
                <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
                    <Leaf size={14} />
                    EcoLoop Customer Dashboard
                </div>

                <h1 className="text-2xl font-bold sm:text-3xl lg:text-4xl">
                    {isPending ? "Welcome..." : `Welcome back, ${userName}!`}
                </h1>

                <p className="mt-3 max-w-xl text-sm leading-6 text-green-50 sm:text-base">
                    Manage your waste collection requests, track your pickups,
                    and make a positive impact on the environment.
                </p>
            </div>

            <div className="pointer-events-none absolute -right-8 -top-10 flex h-48 w-48 items-center justify-center rounded-full border border-white/10 bg-white/10 sm:h-64 sm:w-64">
                <Leaf className="h-24 w-24 text-white/20 sm:h-32 sm:w-32" />
            </div>
        </section>
    );
}