"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Eye,
    Search,
    ChevronLeft,
    ChevronRight,
    RefreshCw,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

interface WasteRequest {
    _id: string;
    requestNumber: string;
    customer: string;
    customerDetails: {
        name: string;
        email: string;
        phoneNumber: string;
    } | null;
    status: string;
    paymentStatus: string;
    estimatedFee: number;
    finalFee?: number;
    createdAt: string;
}

interface Pagination {
    currentPage: number;
    totalPages: number;
    totalRequests: number;
    pageSize: number;
}

interface ApiResponse {
    success: boolean;
    message: string;
    pagination: Pagination;
    data: WasteRequest[];
}

const requestStatuses = [
    "REQUESTED",
    "APPROVED",
    "SCHEDULED",
    "COLLECTED",
    "AWAITING_PAYMENT",
    "PAID",
    "COMPLETED",
    "REJECTED",
    "CANCELLED",
];

const paymentStatuses = ["UNPAID", "PENDING", "PAID", "FAILED"];

export default function AdminRequestsPage() {
    const router = useRouter();

    const [requests, setRequests] = useState<WasteRequest[]>([]);
    const [pagination, setPagination] = useState<Pagination | null>(null);

    const [requestSearch, setRequestSearch] = useState("");
    const [status, setStatus] = useState("");
    const [paymentStatus, setPaymentStatus] = useState("");

    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchRequests = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const params = new URLSearchParams({
                page: String(page),
                limit: "10",
            });

            if (requestSearch.trim()) {
                params.set("search", requestSearch.trim());
            }

            if (status) {
                params.set("status", status);
            }

            if (paymentStatus) {
                params.set("paymentStatus", paymentStatus);
            }

            const response = await apiRequest<ApiResponse>(
                `/api/admin/waste-requests?${params.toString()}`
            );

            setRequests(response.data);
            setPagination(response.pagination);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load collection requests!"
            );
        } finally {
            setLoading(false);
        }
    }, [page, requestSearch, status, paymentStatus]);

    useEffect(() => {
        fetchRequests();
    }, [fetchRequests]);

    const handleReset = () => {
        setRequestSearch("");
        setStatus("");
        setPaymentStatus("");
        setPage(1);
    };

    const getStatusStyle = (value: string) => {
        switch (value) {
            case "COMPLETED":
            case "PAID":
                return "bg-green-100 text-green-700";

            case "SCHEDULED":
            case "COLLECTED":
                return "bg-blue-100 text-blue-700";

            case "REQUESTED":
            case "AWAITING_PAYMENT":
                return "bg-yellow-100 text-yellow-700";

            case "REJECTED":
            case "CANCELLED":
            case "FAILED":
                return "bg-red-100 text-red-700";

            default:
                return "bg-gray-100 text-gray-700";
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">
                        Collection Requests
                    </h1>
                    <p className="mt-1 text-sm text-gray-500">
                        Manage and monitor all waste collection requests.
                    </p>
                </div>

                <button
                    onClick={fetchRequests}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {/* Search & Filters */}
            <div className="rounded-xl border border-gray-200 bg-white p-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    {/* Request Number */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Request Number
                        </label>
                        <div className="relative">
                            <Search
                                size={17}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={requestSearch}
                                onChange={(e) => {
                                    setRequestSearch(e.target.value);
                                    setPage(1);
                                }}
                                placeholder="Search by request number, customer name, email or phone..."
                                className="w-full rounded-lg border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-green-500"
                            />
                        </div>
                    </div>

                    {/* Request Status */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Request Status
                        </label>
                        <select
                            value={status}
                            onChange={(e) => {
                                setStatus(e.target.value);
                                setPage(1);
                            }}
                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
                        >
                            <option value="">All Statuses</option>
                            {requestStatuses.map((item) => (
                                <option key={item} value={item}>
                                    {item.replaceAll("_", " ")}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Payment Status */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Payment Status
                        </label>
                        <select
                            value={paymentStatus}
                            onChange={(e) => {
                                setPaymentStatus(e.target.value);
                                setPage(1);
                            }}
                            className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-sm outline-none focus:border-green-500"
                        >
                            <option value="">All Payments</option>
                            {paymentStatuses.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="mt-4 flex justify-end">
                    <button
                        onClick={handleReset}
                        className="text-sm font-medium text-gray-500 hover:text-gray-900"
                    >
                        Reset Filters
                    </button>
                </div>
            </div>

            {/* Request Table */}
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
                    <h2 className="font-semibold text-gray-900">
                        All Requests
                    </h2>

                    <span className="text-sm text-gray-500">
                        {pagination?.totalRequests ?? 0} requests
                    </span>
                </div>

                {error ? (
                    <div className="p-8 text-center">
                        <p className="text-sm text-red-600">{error}</p>
                        <button
                            onClick={fetchRequests}
                            className="mt-3 text-sm font-medium text-green-600 hover:underline"
                        >
                            Try Again
                        </button>
                    </div>
                ) : loading ? (
                    <div className="p-12 text-center text-sm text-gray-500">
                        Loading collection requests...
                    </div>
                ) : requests.length === 0 ? (
                    <div className="p-12 text-center">
                        <p className="font-medium text-gray-700">
                            No collection requests found.
                        </p>
                        <p className="mt-1 text-sm text-gray-500">
                            Try changing your search or filters.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[900px] text-left text-sm">
                                <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                    <tr>
                                        <th className="px-5 py-4">
                                            Request Number
                                        </th>
                                        <th className="px-5 py-4">
                                            Customer
                                        </th>
                                        <th className="px-5 py-4">
                                            Request Status
                                        </th>
                                        <th className="px-5 py-4">
                                            Payment
                                        </th>
                                        <th className="px-5 py-4">
                                            Estimated Fee
                                        </th>
                                        <th className="px-5 py-4">
                                            Request Date
                                        </th>
                                        <th className="px-5 py-4 text-center">
                                            Action
                                        </th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-gray-100">
                                    {requests.map((request) => (
                                        <tr
                                            key={request._id}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="whitespace-nowrap px-5 py-4 font-medium text-gray-900">
                                                {request.requestNumber}
                                            </td>

                                            <td className="px-5 py-4">
                                                <p className="font-medium text-gray-900">
                                                    {request.customerDetails?.name || "Unknown Customer"}
                                                </p>
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {request.customerDetails?.email || "N/A"}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(request.status)}`}
                                                >
                                                    {request.status.replaceAll(
                                                        "_",
                                                        " "
                                                    )}
                                                </span>
                                            </td>

                                            <td className="px-5 py-4">
                                                <span
                                                    className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${getStatusStyle(request.paymentStatus)}`}
                                                >
                                                    {request.paymentStatus}
                                                </span>
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-gray-700">
                                                ৳
                                                {request.estimatedFee?.toLocaleString(
                                                    "en-BD"
                                                ) ?? 0}
                                            </td>

                                            <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                                                {new Date(
                                                    request.createdAt
                                                ).toLocaleDateString("en-GB")}
                                            </td>

                                            <td className="px-5 py-4 text-center">
                                                <button
                                                    onClick={() =>
                                                        router.push(
                                                            `/admin/requests/${request._id}`
                                                        )
                                                    }
                                                    title="View Request Details"
                                                    className="rounded-lg p-2 text-gray-500 transition hover:bg-green-50 hover:text-green-600"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="flex flex-col gap-4 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-gray-500">
                                Showing{" "}
                                {pagination && pagination.totalRequests > 0
                                    ? (pagination.currentPage - 1) * pagination.pageSize + 1
                                    : 0}
                                {" "}to{" "}
                                {Math.min(
                                    (pagination?.currentPage ?? 1) *
                                    (pagination?.pageSize ?? 10),
                                    pagination?.totalRequests ?? 0
                                )}
                                {" "}of {pagination?.totalRequests ?? 0} requests
                            </p>

                            <div className="flex items-center justify-between gap-2 sm:justify-end">
                                <button
                                    onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                                    disabled={!pagination || pagination.currentPage <= 1}
                                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Previous
                                </button>

                                {pagination && pagination.totalPages > 0 && (
                                    <div className="flex items-center gap-1">
                                        {Array.from(
                                            { length: pagination.totalPages },
                                            (_, index) => index + 1
                                        ).map((pageNumber) => (
                                            <button
                                                key={pageNumber}
                                                onClick={() => setPage(pageNumber)}
                                                className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${pagination.currentPage === pageNumber
                                                    ? "bg-green-600 text-white"
                                                    : "text-gray-600 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {pageNumber}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                <button
                                    onClick={() =>
                                        setPage((prev) =>
                                            Math.min(
                                                pagination?.totalPages ?? 1,
                                                prev + 1
                                            )
                                        )
                                    }
                                    disabled={
                                        !pagination ||
                                        pagination.currentPage >= pagination.totalPages
                                    }
                                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}