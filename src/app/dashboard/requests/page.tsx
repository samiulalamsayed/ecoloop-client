"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Search,
    ClipboardList,
    ArrowUpDown,
    Eye,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

import { apiRequest } from "@/lib/api";
import type {
    WasteRequest,
    WasteRequestResponse,
} from "@/lib/types";

const ITEMS_PER_PAGE = 8;

const statusOptions = [
    "ALL",
    "REQUESTED",
    "APPROVED",
    "REJECTED",
    "SCHEDULED",
    "COLLECTED",
    "AWAITING_PAYMENT",
    "PAID",
    "COMPLETED",
    "CANCELLED",
];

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

export default function CustomerRequestsPage() {
    const [requests, setRequests] = useState<WasteRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("ALL");
    const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        async function loadRequests() {
            try {
                const response = await apiRequest<WasteRequestResponse>(
                    "/api/waste-requests"
                );

                setRequests(response.data);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to load collection requests."
                );
            } finally {
                setLoading(false);
            }
        }

        loadRequests();
    }, []);

    const filteredRequests = useMemo(() => {
        return requests
            .filter((request) =>
                request.requestNumber
                    .toLowerCase()
                    .includes(search.toLowerCase().trim())
            )
            .filter((request) =>
                status === "ALL" ? true : request.status === status
            )
            .sort((a, b) => {
                const dateA = new Date(a.createdAt).getTime();
                const dateB = new Date(b.createdAt).getTime();

                return sortOrder === "newest"
                    ? dateB - dateA
                    : dateA - dateB;
            });
    }, [requests, search, status, sortOrder]);

    const totalPages = Math.ceil(
        filteredRequests.length / ITEMS_PER_PAGE
    );

    const paginatedRequests = filteredRequests.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    function changePage(page: number) {
        setCurrentPage(page);
    }

    useEffect(() => {
        setCurrentPage(1);
    }, [search, status, sortOrder]);

    return (
        <main className="min-h-screen bg-[#f5faf5] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl space-y-7">

                <div>
                    <p className="text-sm font-semibold text-green-600">
                        Customer Dashboard
                    </p>

                    <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                        My Collection Requests
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        View and track all your waste collection requests.
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
                    <div className="relative flex-1">
                        <Search
                            size={19}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search by request number..."
                            className="h-11 w-full rounded-xl border border-gray-200 bg-gray-50 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-100"
                        />
                    </div>

                    <select
                        value={status}
                        onChange={(event) => setStatus(event.target.value)}
                        className="h-11 rounded-xl border border-gray-200 bg-gray-50 px-4 text-sm text-gray-700 outline-none focus:border-green-500"
                    >
                        {statusOptions.map((item) => (
                            <option key={item} value={item}>
                                {item === "ALL"
                                    ? "All Statuses"
                                    : item.replaceAll("_", " ")}
                            </option>
                        ))}
                    </select>

                    <button
                        onClick={() =>
                            setSortOrder((current) =>
                                current === "newest" ? "oldest" : "newest"
                            )
                        }
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                    >
                        <ArrowUpDown size={17} />
                        {sortOrder === "newest"
                            ? "Newest First"
                            : "Oldest First"}
                    </button>
                </div>

                {/* Request List */}
                <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                    <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                        <h2 className="font-bold text-gray-900">
                            Collection History
                        </h2>

                        <span className="text-xs font-medium text-gray-400">
                            {filteredRequests.length} Requests
                        </span>
                    </div>

                    {loading ? (
                        <div className="space-y-4 p-5">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-20 animate-pulse rounded-xl bg-gray-100"
                                />
                            ))}
                        </div>
                    ) : filteredRequests.length === 0 ? (
                        <div className="px-5 py-16 text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                                <ClipboardList size={27} />
                            </div>

                            <h3 className="mt-4 font-bold text-gray-800">
                                No Requests Found
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                No collection requests match your search or filter.
                            </p>

                            <Link
                                href="/dashboard/request-pickup"
                                className="mt-5 inline-flex h-10 items-center rounded-xl bg-green-600 px-5 text-sm font-semibold text-white hover:bg-green-700"
                            >
                                Request a Pickup
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div className="divide-y divide-gray-100">
                                {paginatedRequests.map((request) => (
                                    <div
                                        key={request._id}
                                        className="flex flex-col gap-4 p-5 transition hover:bg-gray-50 sm:flex-row sm:items-center sm:justify-between"
                                    >
                                        <div className="min-w-0">
                                            <h3 className="font-bold text-gray-900">
                                                {request.requestNumber}
                                            </h3>

                                            <p className="mt-1 text-sm text-gray-500">
                                                {request.items
                                                    .map((item) => item.categoryName)
                                                    .join(", ")}
                                            </p>

                                            <p className="mt-1 text-xs text-gray-400">
                                                Submitted:{" "}
                                                {new Date(
                                                    request.createdAt
                                                ).toLocaleDateString("en-GB")}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap items-center gap-3">
                                            <span
                                                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[request.status] ||
                                                    "bg-gray-100 text-gray-600"
                                                    }`}
                                            >
                                                {request.status.replaceAll("_", " ")}
                                            </span>

                                            <span className="text-sm font-bold text-gray-800">
                                                ৳{request.estimatedFee.toLocaleString()}
                                            </span>

                                            <Link
                                                href={`/dashboard/requests/${request._id}`}
                                                className="inline-flex h-9 items-center gap-2 rounded-lg border border-green-100 px-3 text-xs font-semibold text-green-700 transition hover:bg-green-50"
                                            >
                                                <Eye size={15} />
                                                Details
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            <div className="flex flex-col gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="text-sm text-gray-500">
                                    Showing{" "}
                                    {(currentPage - 1) * ITEMS_PER_PAGE + 1}
                                    {" - "}
                                    {Math.min(
                                        currentPage * ITEMS_PER_PAGE,
                                        filteredRequests.length
                                    )}{" "}
                                    of {filteredRequests.length} requests
                                </p>

                                <div className="flex items-center justify-center gap-2">
                                    <button
                                        onClick={() =>
                                            changePage(currentPage - 1)
                                        }
                                        disabled={currentPage === 1}
                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <ChevronLeft size={18} />
                                    </button>

                                    {Array.from(
                                        { length: totalPages },
                                        (_, index) => index + 1
                                    ).map((page) => (
                                        <button
                                            key={page}
                                            onClick={() => changePage(page)}
                                            className={`h-9 min-w-9 rounded-lg px-3 text-sm font-semibold transition ${currentPage === page
                                                    ? "bg-green-600 text-white"
                                                    : "border border-gray-200 text-gray-600 hover:bg-gray-50"
                                                }`}
                                        >
                                            {page}
                                        </button>
                                    ))}

                                    <button
                                        onClick={() =>
                                            changePage(currentPage + 1)
                                        }
                                        disabled={currentPage === totalPages}
                                        className="flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <ChevronRight size={18} />
                                    </button>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}