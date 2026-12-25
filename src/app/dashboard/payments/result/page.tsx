"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
    CheckCircle2,
    XCircle,
    Clock3,
    AlertCircle,
    ArrowRight,
    ReceiptText,
    Loader2,
    CreditCard,
} from "lucide-react";
import { apiRequest } from "@/lib/api";

interface Payment {
    _id: string;
    transactionId: string;
    amount: number;
    currency: string;
    status: "PENDING" | "PAID" | "FAILED";
    gateway: string;
    bankTransactionId?: string;
    paidAt?: string;
    createdAt: string;
    wasteRequest?: {
        requestNumber: string;
    } | null;
}

interface PaymentResponse {
    success: boolean;
    message: string;
    data: Payment;
}

const resultConfig = {
    success: {
        title: "Payment Successful!",
        description:
            "Your payment has been successfully verified. Thank you for using EcoLoop.",
        icon: CheckCircle2,
        color: "text-green-600",
        bg: "bg-green-100",
    },
    paid: {
        title: "Payment Already Completed!",
        description:
            "This transaction has already been successfully verified. No additional payment is required.",
        icon: CheckCircle2,
        color: "text-green-600",
        bg: "bg-green-100",
    },
    failed: {
        title: "Payment Failed!",
        description:
            "Unfortunately, your payment could not be completed. You can retry from your collection request.",
        icon: XCircle,
        color: "text-red-600",
        bg: "bg-red-100",
    },
    cancelled: {
        title: "Payment Cancelled",
        description:
            "You cancelled the payment process. No successful payment was recorded.",
        icon: XCircle,
        color: "text-amber-600",
        bg: "bg-amber-100",
    },
    pending: {
        title: "Payment Pending",
        description:
            "The final payment status could not be confirmed. Please check your payment details.",
        icon: Clock3,
        color: "text-blue-600",
        bg: "bg-blue-100",
    },
    unknown: {
        title: "Payment Status Unavailable",
        description:
            "We could not determine the payment status. Please check your payment history.",
        icon: AlertCircle,
        color: "text-gray-600",
        bg: "bg-gray-100",
    },
};

function PaymentResultContent() {
    const searchParams = useSearchParams();

    const status = searchParams.get("status")?.toLowerCase();
    const transactionId = searchParams.get("transactionId");
    const paymentId = searchParams.get("paymentId");

    const [payment, setPayment] = useState<Payment | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!paymentId) return;

        let active = true;

        const fetchPayment = async () => {
            try {
                setLoading(true);

                const response = await apiRequest<PaymentResponse>(
                    `/api/payments/${paymentId}`
                );

                if (active) {
                    setPayment(response.data);
                }
            } catch {
                if (active) {
                    setPayment(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchPayment();

        return () => {
            active = false;
        };
    }, [paymentId]);

    // Database status takes priority over the redirect status.
    const normalizedStatus =
        payment?.status === "PAID"
            ? "paid"
            : payment?.status === "FAILED"
                ? "failed"
                : payment?.status === "PENDING"
                    ? "pending"
                    : status;

    const result =
        normalizedStatus && normalizedStatus in resultConfig
            ? resultConfig[
            normalizedStatus as keyof typeof resultConfig
            ]
            : resultConfig.unknown;

    const StatusIcon = result.icon;

    const formatDate = (date?: string) => {
        if (!date) return "—";

        return new Date(date).toLocaleString("en-BD", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-[#f5faf5] px-4 py-10">
            <div className="w-full max-w-lg rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm sm:p-10">

                {/* Status Icon */}
                <div
                    className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${result.bg} ${result.color}`}
                >
                    <StatusIcon size={42} />
                </div>

                {/* Result */}
                <h1 className="mt-6 text-2xl font-bold text-gray-900 sm:text-3xl">
                    {result.title}
                </h1>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-gray-500">
                    {result.description}
                </p>

                {/* Payment Information */}
                {transactionId && (
                    <div className="mt-7 overflow-hidden rounded-xl border border-gray-100 bg-gray-50 text-left">

                        <div className="flex items-center gap-2 border-b border-gray-200 p-4 text-sm font-semibold text-gray-700">
                            <ReceiptText size={18} />
                            Transaction Information
                        </div>

                        <div className="space-y-4 p-4">

                            <div>
                                <p className="text-xs text-gray-500">
                                    Transaction ID
                                </p>

                                <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                                    {transactionId}
                                </p>
                            </div>

                            {loading ? (
                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <Loader2
                                        size={16}
                                        className="animate-spin"
                                    />
                                    Loading payment information...
                                </div>
                            ) : payment ? (
                                <>
                                    <DetailRow
                                        label="Amount"
                                        value={`৳${payment.amount.toLocaleString("en-BD")}`}
                                    />

                                    <DetailRow
                                        label="Payment Method"
                                        value={payment.gateway}
                                    />

                                    <DetailRow
                                        label="Payment Status"
                                        value={payment.status}
                                    />

                                    <DetailRow
                                        label="Payment Date"
                                        value={formatDate(
                                            payment.paidAt || payment.createdAt
                                        )}
                                    />

                                    <DetailRow
                                        label="Request Number"
                                        value={
                                            payment.wasteRequest?.requestNumber ||
                                            "—"
                                        }
                                    />
                                </>
                            ) : (
                                <p className="text-sm text-gray-500">
                                    Detailed payment information is unavailable.
                                    You can check your payment history.
                                </p>
                            )}
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="mt-8 flex flex-col gap-3">

                    {payment && (
                        <Link
                            href={`/dashboard/payments/${payment._id}`}
                            className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                            <CreditCard size={18} />
                            View Payment Details
                            <ArrowRight size={18} />
                        </Link>
                    )}

                    <Link
                        href="/dashboard/payments"
                        className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        <ReceiptText size={18} />
                        View Payment History
                    </Link>

                    <Link
                        href="/dashboard/requests"
                        className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        My Collection Requests
                    </Link>

                    <Link
                        href="/dashboard"
                        className="rounded-lg border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                    >
                        Back to Dashboard
                    </Link>
                </div>

                <p className="mt-7 text-xs text-gray-400">
                    EcoLoop - Smart Waste Collection & Recycling Platform
                </p>
            </div>
        </main>
    );
}

function DetailRow({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center justify-between gap-3">
            <span className="text-sm text-gray-500">{label}</span>
            <span className="break-all text-right text-sm font-medium text-gray-900">
                {value}
            </span>
        </div>
    );
}

export default function PaymentResultPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#f5faf5]">
                    <Loader2
                        size={32}
                        className="animate-spin text-green-600"
                    />
                </div>
            }
        >
            <PaymentResultContent />
        </Suspense>
    );
}