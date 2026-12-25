"use client";

export default function GlobalError({
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html lang="en">
            <body className="bg-gray-50">
                <main className="flex min-h-screen items-center justify-center px-4">
                    <div className="w-full max-w-md text-center">
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">
                            ⚠️
                        </div>

                        <h1 className="mt-6 text-2xl font-bold text-gray-900">
                            Application Error
                        </h1>

                        <p className="mt-3 text-sm leading-6 text-gray-500">
                            Something unexpected happened. EcoLoop is unable to load
                            right now. Please try again.
                        </p>

                        <button
                            onClick={reset}
                            className="mt-7 rounded-lg bg-green-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                            Reload Application
                        </button>
                    </div>
                </main>
            </body>
        </html>
    );
}