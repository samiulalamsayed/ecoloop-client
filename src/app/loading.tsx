export default function Loading() {
    return (
        <main className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-4">
            <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute inset-0 animate-spin rounded-full border-4 border-green-100 border-t-green-600" />

                <span className="text-2xl">♻️</span>
            </div>

            <div className="text-center">
                <h2 className="text-lg font-semibold text-gray-800">
                    EcoLoop
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Loading your experience...
                </p>
            </div>
        </main>
    );
}