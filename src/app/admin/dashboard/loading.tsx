export default function DashboardLoading() {
    return (
        <div className="space-y-6 p-4 sm:p-6">
            {/* Header */}
            <div className="space-y-2">
                <div className="h-7 w-48 animate-pulse rounded-lg bg-gray-200" />
                <div className="h-4 w-64 animate-pulse rounded-lg bg-gray-100" />
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                    <div
                        key={index}
                        className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm"
                    >
                        <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
                        <div className="mt-4 h-8 w-20 animate-pulse rounded bg-gray-200" />
                        <div className="mt-3 h-3 w-32 animate-pulse rounded bg-gray-100" />
                    </div>
                ))}
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-gray-100 bg-white p-5">
                <div className="mb-6 h-6 w-40 animate-pulse rounded bg-gray-200" />

                <div className="space-y-5">
                    {Array.from({ length: 5 }).map((_, index) => (
                        <div key={index} className="flex gap-4">
                            <div className="h-10 flex-1 animate-pulse rounded bg-gray-100" />
                            <div className="h-10 flex-1 animate-pulse rounded bg-gray-100" />
                            <div className="h-10 flex-1 animate-pulse rounded bg-gray-100" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}