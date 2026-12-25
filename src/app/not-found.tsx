import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-[75vh] items-center justify-center px-4 py-12">
            <div className="w-full max-w-lg text-center">
                <h1 className="text-8xl font-extrabold tracking-tight text-green-600 sm:text-9xl">
                    404
                </h1>

                <div className="mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-3xl">
                    ♻️
                </div>

                <h2 className="mt-6 text-2xl font-bold text-gray-900">
                    Page Not Found
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    Oops! The page you are looking for doesn't exist or may
                    have been moved.
                </p>

                <Link
                    href="/"
                    className="mt-7 inline-flex rounded-lg bg-green-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                    Back to Home
                </Link>
            </div>
        </main>
    );
}