import Link from "next/link";
import {
    ClipboardList,
    ArrowRight,
    PlusCircle,
} from "lucide-react";

export default function RecentRequests() {
    return (
        <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-bold text-gray-900">
                        Recent Requests
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                        Keep track of your latest waste collection requests.
                    </p>
                </div>

                <Link
                    href="/dashboard/my-requests"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 transition hover:text-green-700"
                >
                    View All
                    <ArrowRight size={16} />
                </Link>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white px-5 py-12 text-center shadow-sm sm:px-8">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                    <ClipboardList size={30} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-gray-900">
                    No Collection Requests Yet
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                    You haven't submitted any waste collection requests yet.
                    Start by scheduling your first pickup with EcoLoop.
                </p>

                <Link
                    href="/dashboard/request-pickup"
                    className="mt-6 inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-green-600 px-5 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                    <PlusCircle size={18} />
                    Request a Pickup
                </Link>
            </div>
        </section>
    );
}