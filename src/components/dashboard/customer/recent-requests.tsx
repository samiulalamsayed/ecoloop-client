import Link from "next/link";
import {
    ClipboardList,
    ArrowRight,
    PlusCircle,
} from "lucide-react";

import type { WasteRequest } from "@/lib/types";

interface RecentRequestsProps {
    requests: WasteRequest[];
}

const statusStyles: Record<string, string> = {
    REQUESTED: "bg-blue-50 text-blue-700",
    APPROVED: "bg-indigo-50 text-indigo-700",
    REJECTED: "bg-red-50 text-red-700",
    SCHEDULED: "bg-amber-50 text-amber-700",
    COLLECTED: "bg-purple-50 text-purple-700",
    AWAITING_PAYMENT: "bg-orange-50 text-orange-700",
    PAID: "bg-green-50 text-green-700",
    COMPLETED: "bg-emerald-50 text-emerald-700",
    CANCELLED: "bg-gray-100 text-gray-600",
};

function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

export default function RecentRequests({
    requests,
}: RecentRequestsProps) {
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

            {requests.length === 0 ? (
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
            ) : (
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="divide-y divide-gray-100">
                        {requests.map((request) => (
                            <div
                                key={request._id}
                                className="flex flex-col gap-3 p-5 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <div className="min-w-0">
                                    <h3 className="font-semibold text-gray-900">
                                        {request.requestNumber}
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        {request.items
                                            .map((item) => item.categoryName)
                                            .join(", ")}
                                    </p>

                                    <p className="mt-1 text-xs text-gray-400">
                                        Pickup: {formatDate(request.preferredPickupDate)}
                                    </p>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    <span
                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[request.status] ||
                                            "bg-gray-100 text-gray-600"
                                            }`}
                                    >
                                        {request.status.replaceAll("_", " ")}
                                    </span>

                                    <span className="text-sm font-semibold text-gray-900">
                                        ৳{request.estimatedFee.toLocaleString()}
                                    </span>

                                    <Link
                                        href={`/dashboard/my-requests/${request._id}`}
                                        className="text-sm font-semibold text-green-600 hover:text-green-700"
                                    >
                                        Details
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}