"use client";

import { useEffect } from "react";
import Link from "next/link";

interface ErrorProps {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
    useEffect(() => {
        console.error("Application Error:", error);
    }, [error]);

    return (
        <main className="flex min-h-[70vh] items-center justify-center px-4 py-12">
            <div className="w-full max-w-md text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">
                    ⚠️
                </div>

                <h1 className="mt-6 text-2xl font-bold text-gray-900">
                    Something went wrong!
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    We encountered an unexpected problem while loading this page.
                    Please try again.
                </p>

                {error.digest && (
                    <p className="mt-3 text-xs text-gray-400">
                        Error ID: {error.digest}
                    </p>
                )}

                <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                    <button
                        onClick={reset}
                        className="rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                        Try Again
                    </button>

                    <Link
                        href="/"
                        className="rounded-lg border border-gray-200 px-6 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        Back to Home
                    </Link>
                </div>
            </div>
        </main>
    );
}