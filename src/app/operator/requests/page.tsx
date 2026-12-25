"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Search,
    ClipboardList,
    Loader2,
    AlertCircle,
    Eye,
    CalendarDays,
    MapPin,
    RefreshCw,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

interface WasteItem {
    categoryName?: string;
    estimatedWeight?: number;
    actualWeight?: number;
}

interface Customer {
    name?: string;
    email?: string;
}

interface WasteRequest {
    _id: string;
    requestNumber: string;
    customer?: Customer | string;
    pickupAddress: string;
    city?: string;
    preferredPickupDate: string;
    items: WasteItem[];
    status: string;
    createdAt?: string;
}

interface ApiResponse {
    success: boolean;
    message: string;
    data: WasteRequest[];
}

const ITEMS_PER_PAGE = 8;

const statusStyles: Record<string, string> = {
    APPROVED: "bg-blue-50 text-blue-700",
    SCHEDULED: "bg-indigo-50 text-indigo-700",
    COLLECTED: "bg-amber-50 text-amber-700",
    AWAITING_PAYMENT: "bg-orange-50 text-orange-700",
    PAID: "bg-teal-50 text-teal-700",
    COMPLETED: "bg-green-50 text-green-700",
    REJECTED: "bg-red-50 text-red-700",
    CANCELLED: "bg-gray-100 text-gray-600",
};

export default function OperatorRequestsPage() {
    const [requests, setRequests] = useState<WasteRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [currentPage, setCurrentPage] = useState(1);
    const [sortOrder, setSortOrder] = useState("newest");

    async function fetchRequests() {
        try {
            setLoading(true);
            setError("");

            const response = await apiRequest<ApiResponse>(
                "/api/operators/my-requests"
            );

            setRequests(response.data || []);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load assigned requests."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchRequests();
    }, []);

    const filteredRequests = useMemo(() => {
        const result = requests.filter((request) => {
            const matchesSearch =
                request.requestNumber
                    .toLowerCase()
                    .includes(search.toLowerCase()) ||
                (typeof request.customer === "object" &&
                    request.customer?.name
                        ?.toLowerCase()
                        .includes(search.toLowerCase()));

            const matchesStatus =
                statusFilter === "ALL" ||
                request.status === statusFilter;

            return matchesSearch && matchesStatus;
        });

        result.sort((a, b) => {
            const dateA = new Date(
                a.createdAt || a.preferredPickupDate
            ).getTime();

            const dateB = new Date(
                b.createdAt || b.preferredPickupDate
            ).getTime();

            return sortOrder === "newest"
                ? dateB - dateA
                : dateA - dateB;
        });

        return result;
    }, [requests, search, statusFilter, sortOrder]);

    const totalPages = Math.ceil(
        filteredRequests.length / ITEMS_PER_PAGE
    );

    const paginatedRequests = filteredRequests.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    function getCustomerName(customer?: Customer | string) {
        if (!customer) return "Customer";

        if (typeof customer === "string") {
            return "Customer";
        }

        return customer.name || customer.email || "Customer";
    }

    function formatDate(date: string) {
        if (!date) return "Not specified";

        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    }

    function formatStatus(status: string) {
        return status.replaceAll("_", " ");
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-sm font-medium text-green-600">
                        Operator Workspace
                    </p>

                    <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                        My Assigned Requests
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage and monitor your assigned waste collection requests.
                    </p>
                </div>

                <button
                    onClick={fetchRequests}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                >
                    <RefreshCw
                        className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
                    />
                    Refresh
                </button>
            </div>

            {/* Summary */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-green-50 p-3 text-green-600">
                        <ClipboardList className="h-6 w-6" />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Total Assigned Requests
                        </p>
                        <h2 className="text-2xl font-bold text-gray-900">
                            {requests.length}
                        </h2>
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <section className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5">
                <div className="grid gap-4 md:grid-cols-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />

                        <input
                            type="text"
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setCurrentPage(1);
                            }}
                            placeholder="Search request number or customer"
                            className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                        />
                    </div>

                    <select
                        value={statusFilter}
                        onChange={(event) => {
                            setStatusFilter(event.target.value);
                            setCurrentPage(1);
                        }}
                        className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
                    >
                        <option value="ALL">All Statuses</option>
                        <option value="APPROVED">Approved</option>
                        <option value="SCHEDULED">Scheduled</option>
                        <option value="COLLECTED">Collected</option>
                        <option value="AWAITING_PAYMENT">
                            Awaiting Payment
                        </option>
                        <option value="PAID">Paid</option>
                        <option value="COMPLETED">Completed</option>
                    </select>

                    <select
                        value={sortOrder}
                        onChange={(event) => {
                            setSortOrder(event.target.value);
                            setCurrentPage(1);
                        }}
                        className="rounded-xl border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                    </select>
                </div>
            </section>

            {/* Loading */}
            {loading && (
                <div className="flex min-h-64 items-center justify-center rounded-2xl border border-gray-200 bg-white">
                    <Loader2 className="h-8 w-8 animate-spin text-green-600" />
                </div>
            )}

            {/* Error */}
            {!loading && error && (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                    <AlertCircle className="mb-3 h-9 w-9 text-red-500" />

                    <p className="font-medium text-red-700">{error}</p>

                    <button
                        onClick={fetchRequests}
                        className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700"
                    >
                        Try Again
                    </button>
                </div>
            )}

            {/* Requests Table */}
            {!loading && !error && (
                <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-2 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <h2 className="font-semibold text-gray-900">
                            Collection Requests
                        </h2>

                        <p className="text-sm text-gray-500">
                            {filteredRequests.length} requests found
                        </p>
                    </div>

                    {paginatedRequests.length === 0 ? (
                        <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                            <ClipboardList className="mb-3 h-12 w-12 text-gray-300" />

                            <h3 className="font-semibold text-gray-700">
                                No requests found
                            </h3>

                            <p className="mt-1 text-sm text-gray-500">
                                No assigned requests match your search or filter.
                            </p>
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden overflow-x-auto lg:block">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-xs uppercase tracking-wider text-gray-500">
                                        <tr>
                                            <th className="px-5 py-4">
                                                Request
                                            </th>
                                            <th className="px-5 py-4">
                                                Customer
                                            </th>
                                            <th className="px-5 py-4">
                                                Pickup Information
                                            </th>
                                            <th className="px-5 py-4">
                                                Categories & Weight
                                            </th>
                                            <th className="px-5 py-4">
                                                Status
                                            </th>
                                            <th className="px-5 py-4 text-right">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {paginatedRequests.map((request) => (
                                            <tr
                                                key={request._id}
                                                className="transition hover:bg-gray-50"
                                            >
                                                <td className="px-5 py-4">
                                                    <p className="font-semibold text-gray-900">
                                                        {request.requestNumber}
                                                    </p>
                                                    <p className="mt-1 text-xs text-gray-400">
                                                        {formatDate(
                                                            request.createdAt ||
                                                            request.preferredPickupDate
                                                        )}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4 font-medium text-gray-700">
                                                    {getCustomerName(
                                                        request.customer
                                                    )}
                                                </td>

                                                <td className="max-w-52 px-5 py-4">
                                                    <div className="flex items-start gap-2 text-gray-600">
                                                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                                                        <span>
                                                            {request.pickupAddress}
                                                            {request.city
                                                                ? `, ${request.city}`
                                                                : ""}
                                                        </span>
                                                    </div>

                                                    <p className="mt-2 flex items-center gap-2 text-xs text-gray-500">
                                                        <CalendarDays className="h-3.5 w-3.5" />
                                                        {formatDate(
                                                            request.preferredPickupDate
                                                        )}
                                                    </p>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <div className="space-y-1">
                                                        {request.items.map(
                                                            (item, index) => (
                                                                <p
                                                                    key={index}
                                                                    className="text-xs text-gray-600"
                                                                >
                                                                    {item.categoryName ||
                                                                        "Category"}{" "}
                                                                    —{" "}
                                                                    {item.estimatedWeight ??
                                                                        0}{" "}
                                                                    kg
                                                                </p>
                                                            )
                                                        )}
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4">
                                                    <StatusBadge
                                                        status={request.status}
                                                    />
                                                </td>

                                                <td className="px-5 py-4 text-right">
                                                    <Link
                                                        href={`/operator/requests/${request._id}`}
                                                        className="inline-flex items-center gap-1.5 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-100"
                                                    >
                                                        <Eye className="h-4 w-4" />
                                                        View Details
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile and Tablet Cards */}
                            <div className="grid gap-4 p-4 lg:hidden">
                                {paginatedRequests.map((request) => (
                                    <div
                                        key={request._id}
                                        className="rounded-xl border border-gray-200 p-4"
                                    >
                                        <div className="flex flex-wrap items-start justify-between gap-3">
                                            <div>
                                                <p className="font-semibold text-gray-900">
                                                    {request.requestNumber}
                                                </p>
                                                <p className="mt-1 text-sm text-gray-500">
                                                    {getCustomerName(
                                                        request.customer
                                                    )}
                                                </p>
                                            </div>

                                            <StatusBadge
                                                status={request.status}
                                            />
                                        </div>

                                        <div className="mt-4 space-y-3 text-sm text-gray-600">
                                            <p className="flex items-start gap-2">
                                                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                                                {request.pickupAddress}
                                                {request.city
                                                    ? `, ${request.city}`
                                                    : ""}
                                            </p>

                                            <p className="flex items-center gap-2">
                                                <CalendarDays className="h-4 w-4 text-green-600" />
                                                {formatDate(
                                                    request.preferredPickupDate
                                                )}
                                            </p>

                                            <div>
                                                <p className="mb-1 font-medium text-gray-700">
                                                    Waste Categories
                                                </p>

                                                {request.items.map(
                                                    (item, index) => (
                                                        <p
                                                            key={index}
                                                            className="text-xs text-gray-500"
                                                        >
                                                            {item.categoryName ||
                                                                "Category"}{" "}
                                                            —{" "}
                                                            {item.estimatedWeight ??
                                                                0}{" "}
                                                            kg
                                                        </p>
                                                    )
                                                )}
                                            </div>
                                        </div>

                                        <Link
                                            href={`/operator/requests/${request._id}`}
                                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                                        >
                                            <Eye className="h-4 w-4" />
                                            View Details
                                        </Link>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {totalPages > 0 && (
                                <div className="flex flex-col gap-4 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="text-sm text-gray-500">
                                        Showing{" "}
                                        {filteredRequests.length > 0
                                            ? (currentPage - 1) * ITEMS_PER_PAGE + 1
                                            : 0}
                                        {" "}to{" "}
                                        {Math.min(
                                            currentPage * ITEMS_PER_PAGE,
                                            filteredRequests.length
                                        )}
                                        {" "}of {filteredRequests.length} requests
                                    </p>

                                    <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
                                        <button
                                            onClick={() =>
                                                setCurrentPage((prev) => Math.max(1, prev - 1))
                                            }
                                            disabled={currentPage <= 1}
                                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Previous
                                        </button>

                                        <div className="flex items-center gap-1">
                                            {Array.from(
                                                { length: totalPages },
                                                (_, index) => index + 1
                                            ).map((pageNumber) => (
                                                <button
                                                    key={pageNumber}
                                                    onClick={() => setCurrentPage(pageNumber)}
                                                    className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${currentPage === pageNumber
                                                            ? "bg-green-600 text-white"
                                                            : "text-gray-600 hover:bg-gray-100"
                                                        }`}
                                                >
                                                    {pageNumber}
                                                </button>
                                            ))}
                                        </div>

                                        <button
                                            onClick={() =>
                                                setCurrentPage((prev) =>
                                                    Math.min(totalPages, prev + 1)
                                                )
                                            }
                                            disabled={currentPage >= totalPages}
                                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </section>
            )}
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    return (
        <span
            className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[status] || "bg-gray-100 text-gray-600"
                }`}
        >
            {status.replaceAll("_", " ")}
        </span>
    );
}