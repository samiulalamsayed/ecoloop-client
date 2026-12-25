import Link from "next/link";

export default function UnauthorizedPage() {
    return (
        <main className="flex min-h-[75vh] items-center justify-center px-4 py-12">
            <div className="w-full max-w-md text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-yellow-50 text-4xl">
                    🔒
                </div>

                <h1 className="mt-6 text-6xl font-extrabold text-gray-900">
                    401
                </h1>

                <h2 className="mt-4 text-xl font-bold text-gray-900">
                    Authentication Required
                </h2>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                    You need to sign in to access this page. Please log in
                    to continue.
                </p>

                <Link
                    href="/sign-in"
                    className="mt-7 inline-flex rounded-lg bg-green-600 px-7 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                    Sign In
                </Link>
            </div>
        </main>
    );
}