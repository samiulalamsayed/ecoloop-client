"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
    CheckCircle2,
    XCircle,
    Clock3,
    AlertCircle,
    ArrowRight,
    ReceiptText,
} from "lucide-react";

function PaymentResultContent() {
    const searchParams = useSearchParams();

    const status = searchParams.get("status")?.toLowerCase();
    const transactionId = searchParams.get("transactionId");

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
                "Unfortunately, your payment could not be completed. Your request has not been marked as paid. You can retry from your request details page.",
            icon: XCircle,
            color: "text-red-600",
            bg: "bg-red-100",
        },

        cancelled: {
            title: "Payment Cancelled",
            description:
                "You cancelled the payment process. No successful payment was recorded. You can return to your request and try again.",
            icon: Clock3,
            color: "text-amber-600",
            bg: "bg-amber-100",
        },

        pending: {
            title: "Payment Processing",
            description:
                "Your payment is still being processed. Please wait for confirmation. Avoid making another payment while this transaction is pending.",
            icon: Clock3,
            color: "text-blue-600",
            bg: "bg-blue-100",
        },

        unknown: {
            title: "Payment Status Unavailable",
            description:
                "We could not determine the final payment status. Please check your payment history before attempting another payment.",
            icon: AlertCircle,
            color: "text-gray-600",
            bg: "bg-gray-100",
        },
    };

    const result =
        resultConfig[
        status && status in resultConfig
            ? (status as keyof typeof resultConfig)
            : "unknown"
        ];

    const StatusIcon = result.icon;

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

                {/* Transaction Information */}
                {transactionId && (
                    <div className="mt-7 rounded-xl border border-gray-100 bg-gray-50 p-4 text-left">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                            <ReceiptText size={18} />
                            Transaction Information
                        </div>

                        <div className="mt-3">
                            <p className="text-xs text-gray-500">
                                Transaction ID
                            </p>

                            <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                                {transactionId}
                            </p>
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="mt-8 flex flex-col gap-3">
                    <Link
                        href="/dashboard/payments"
                        className="flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                    >
                        View Payment History
                        <ArrowRight size={18} />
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

export default function PaymentResultPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-screen items-center justify-center bg-[#f5faf5]">
                    <div className="h-8 w-8 animate-spin rounded-full border-4 border-green-600 border-t-transparent" />
                </div>
            }
        >
            <PaymentResultContent />
        </Suspense>
    );
}