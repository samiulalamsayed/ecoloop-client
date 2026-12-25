import Link from "next/link";

export default function ForbiddenPage() {
    return (
        <main className="flex min-h-[75vh] items-center justify-center px-4 py-12">
            <div className="w-full max-w-md text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-4xl">
                    🚫
                </div>

                <h1 className="mt-6 text-6xl font-extrabold text-red-500">
                    403
                </h1>

                <h2 className="mt-4 text-xl font-bold text-gray-900">
                    Access Denied
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    Sorry, you don't have permission to access this resource.
                    Please contact the administrator if you think this is a mistake.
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