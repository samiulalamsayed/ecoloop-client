"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
    CreditCard,
    Eye,
    Loader2,
    ReceiptText,
    RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";

interface Payment {
    _id: string;
    wasteRequest: {
        _id: string;
        requestNumber: string;
    } | null;
    transactionId: string;
    amount: number;
    currency: string;
    status: "PENDING" | "PAID" | "FAILED";
    gateway: string;
    bankTransactionId?: string;
    paidAt?: string;
    createdAt: string;
}

interface PaymentPagination {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

interface PaymentResponse {
    success: boolean;
    message: string;
    data: Payment[];
    pagination: PaymentPagination;
}

const PAGE_SIZE = 10;

const statusStyles = {
    PENDING: "bg-amber-100 text-amber-700",
    PAID: "bg-green-100 text-green-700",
    FAILED: "bg-red-100 text-red-700",
};

export default function PaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [pagination, setPagination] =
        useState<PaymentPagination | null>(null);

    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);

    const fetchPayments = useCallback(async () => {
        try {
            setLoading(true);

            const response = await apiRequest<PaymentResponse>(
                `/api/payments?page=${page}&limit=${PAGE_SIZE}`
            );

            setPayments(response.data);
            setPagination(response.pagination);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load payment history!"
            );
        } finally {
            setLoading(false);
        }
    }, [page]);

    useEffect(() => {
        fetchPayments();
    }, [fetchPayments]);

    const formatDate = (date?: string) => {
        if (!date) return "—";

        return new Date(date).toLocaleDateString("en-BD", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const totalPaid = payments
        .filter((payment) => payment.status === "PAID")
        .reduce((total, payment) => total + payment.amount, 0);

    const startItem =
        pagination && pagination.total > 0
            ? (pagination.page - 1) * pagination.limit + 1
            : 0;

    const endItem = pagination
        ? Math.min(
            pagination.page * pagination.limit,
            pagination.total
        )
        : 0;

    return (
        <main className="min-h-screen bg-[#f5faf5] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Header */}
                <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <p className="text-sm font-medium text-green-700">
                            Customer Dashboard
                        </p>

                        <h1 className="mt-1 text-3xl font-bold text-gray-900">
                            Payment History
                        </h1>

                        <p className="mt-2 text-sm text-gray-600">
                            View and manage your collection payments.
                        </p>
                    </div>

                    <button
                        onClick={fetchPayments}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                        <RefreshCw
                            size={16}
                            className={loading ? "animate-spin" : ""}
                        />
                        Refresh
                    </button>
                </div>

                {/* Summary */}
                <div className="mb-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-green-100 p-3 text-green-700">
                                <CreditCard size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Total Transactions
                                </p>

                                <h2 className="text-2xl font-bold text-gray-900">
                                    {pagination?.total ?? 0}
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="rounded-lg bg-blue-100 p-3 text-blue-700">
                                <ReceiptText size={22} />
                            </div>

                            <div>
                                <p className="text-sm text-gray-500">
                                    Paid Amount (Current Page)
                                </p>

                                <h2 className="text-2xl font-bold text-gray-900">
                                    ৳{totalPaid.toLocaleString("en-BD")}
                                </h2>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Payment History */}
                <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                    <div className="border-b border-gray-100 px-5 py-5 sm:px-6">
                        <h2 className="text-lg font-semibold text-gray-900">
                            Transactions
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Your complete payment records.
                        </p>
                    </div>

                    {loading ? (
                        <div className="flex min-h-64 items-center justify-center">
                            <Loader2
                                size={28}
                                className="animate-spin text-green-600"
                            />
                        </div>
                    ) : payments.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
                            <div className="mb-4 rounded-full bg-green-50 p-4 text-green-600">
                                <ReceiptText size={30} />
                            </div>

                            <h3 className="text-lg font-semibold text-gray-900">
                                No Payment History
                            </h3>

                            <p className="mt-2 max-w-sm text-sm text-gray-500">
                                You haven&apos;t made any payments yet.
                                Your transactions will appear here.
                            </p>

                            <Link
                                href="/dashboard/requests"
                                className="mt-5 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700"
                            >
                                View My Requests
                            </Link>
                        </div>
                    ) : (
                        <>
                            {/* Desktop Table */}
                            <div className="hidden overflow-x-auto md:block">
                                <table className="w-full text-left text-sm">
                                    <thead className="bg-gray-50 text-xs uppercase text-gray-500">
                                        <tr>
                                            <th className="px-6 py-4">
                                                Request Number
                                            </th>
                                            <th className="px-6 py-4">
                                                Transaction ID
                                            </th>
                                            <th className="px-6 py-4">
                                                Amount
                                            </th>
                                            <th className="px-6 py-4">
                                                Method
                                            </th>
                                            <th className="px-6 py-4">
                                                Date
                                            </th>
                                            <th className="px-6 py-4">
                                                Status
                                            </th>
                                            <th className="px-6 py-4">
                                                Action
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-gray-100">
                                        {payments.map((payment) => (
                                            <tr
                                                key={payment._id}
                                                className="transition hover:bg-gray-50"
                                            >
                                                <td className="px-6 py-4 font-medium text-gray-900">
                                                    {payment.wasteRequest?.requestNumber || "—"}
                                                </td>

                                                <td className="px-6 py-4 text-gray-600">
                                                    {payment.transactionId}
                                                </td>

                                                <td className="px-6 py-4 font-semibold text-gray-900">
                                                    ৳{payment.amount.toLocaleString("en-BD")}
                                                </td>

                                                <td className="px-6 py-4 text-gray-600">
                                                    {payment.gateway}
                                                </td>

                                                <td className="px-6 py-4 text-gray-600">
                                                    {formatDate(
                                                        payment.paidAt || payment.createdAt
                                                    )}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[payment.status]}`}
                                                    >
                                                        {payment.status}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <Link
                                                        href={`/dashboard/payments/${payment._id}`}
                                                        className="inline-flex items-center gap-1.5 font-medium text-green-700 hover:text-green-800"
                                                    >
                                                        <Eye size={16} />
                                                        Details
                                                    </Link>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="divide-y divide-gray-100 md:hidden">
                                {payments.map((payment) => (
                                    <div
                                        key={payment._id}
                                        className="space-y-3 p-5"
                                    >
                                        <div className="flex items-start justify-between gap-3">
                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Request Number
                                                </p>

                                                <p className="mt-1 font-semibold text-gray-900">
                                                    {payment.wasteRequest?.requestNumber || "—"}
                                                </p>
                                            </div>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[payment.status]}`}
                                            >
                                                {payment.status}
                                            </span>
                                        </div>

                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Transaction ID
                                            </p>

                                            <p className="mt-1 break-all text-sm text-gray-700">
                                                {payment.transactionId}
                                            </p>
                                        </div>

                                        <div className="flex justify-between gap-3">
                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Amount
                                                </p>

                                                <p className="mt-1 font-semibold text-gray-900">
                                                    ৳{payment.amount.toLocaleString("en-BD")}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Method
                                                </p>

                                                <p className="mt-1 text-sm text-gray-700">
                                                    {payment.gateway}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Date
                                                </p>

                                                <p className="mt-1 text-sm text-gray-700">
                                                    {formatDate(
                                                        payment.paidAt || payment.createdAt
                                                    )}
                                                </p>
                                            </div>
                                        </div>

                                        <Link
                                            href={`/dashboard/payments/${payment._id}`}
                                            className="inline-flex items-center gap-2 pt-1 text-sm font-semibold text-green-700"
                                        >
                                            <Eye size={16} />
                                            View Details
                                        </Link>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination */}
                            {pagination && pagination.totalPages > 0 && (
                                <div className="flex flex-col gap-4 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                                    <p className="text-sm text-gray-500">
                                        Showing {startItem} to {endItem} of{" "}
                                        {pagination.total} payments
                                    </p>

                                    <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-end">
                                        <button
                                            onClick={() =>
                                                setPage((prev) =>
                                                    Math.max(1, prev - 1)
                                                )
                                            }
                                            disabled={page <= 1 || loading}
                                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Previous
                                        </button>

                                        <div className="flex flex-wrap items-center justify-center gap-1">
                                            {Array.from(
                                                {
                                                    length: pagination.totalPages,
                                                },
                                                (_, index) => index + 1
                                            ).map((pageNumber) => (
                                                <button
                                                    key={pageNumber}
                                                    onClick={() =>
                                                        setPage(pageNumber)
                                                    }
                                                    disabled={loading}
                                                    className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition disabled:cursor-not-allowed ${page === pageNumber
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
                                                setPage((prev) =>
                                                    Math.min(
                                                        pagination.totalPages,
                                                        prev + 1
                                                    )
                                                )
                                            }
                                            disabled={
                                                page >= pagination.totalPages ||
                                                loading
                                            }
                                            className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                        >
                                            Next
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </main>
    );
}
