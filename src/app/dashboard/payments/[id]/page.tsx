"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
    ArrowLeft,
    CheckCircle2,
    Clock3,
    CreditCard,
    FileText,
    Loader2,
    Download,
    XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest, apiDownload } from "@/lib/api";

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
    validationId?: string;
    bankTransactionId?: string;
    paidAt?: string;
    createdAt: string;
    updatedAt: string;
}

interface PaymentResponse {
    success: boolean;
    message: string;
    data: Payment;
}

const statusConfig = {
    PENDING: {
        label: "Pending",
        icon: Clock3,
        style: "bg-amber-100 text-amber-700",
        description: "Your payment is currently being processed.",
    },
    PAID: {
        label: "Paid",
        icon: CheckCircle2,
        style: "bg-green-100 text-green-700",
        description: "Your payment has been successfully completed.",
    },
    FAILED: {
        label: "Failed",
        icon: XCircle,
        style: "bg-red-100 text-red-700",
        description: "Your payment could not be completed.",
    },
};

export default function PaymentDetailsPage() {
    const params = useParams();
    const id = params.id as string;

    const [payment, setPayment] = useState<Payment | null>(null);
    const [loading, setLoading] = useState(true);
    const [downloading, setDownloading] = useState(false);

    useEffect(() => {
        const fetchPaymentDetails = async () => {
            try {
                setLoading(true);

                const response = await apiRequest<PaymentResponse>(
                    `/api/payments/${id}`
                );

                setPayment(response.data);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to load payment details!"
                );
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchPaymentDetails();
        }
    }, [id]);

    // Download PDF receipt
    const handleDownloadReceipt = async () => {
        if (!payment || payment.status !== "PAID") {
            toast.error("Receipt is only available for successful payments.");
            return;
        }

        try {
            setDownloading(true);

            const blob = await apiDownload(
                `/api/payments/${payment._id}/receipt`
            );

            const downloadUrl = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = downloadUrl;
            link.download = `EcoLoop-Receipt-${payment.transactionId}.pdf`;

            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(downloadUrl);

            toast.success("Receipt downloaded successfully!");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to download receipt!"
            );
        } finally {
            setDownloading(false);
        }
    };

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

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="animate-spin text-green-600" size={32} />
            </div>
        );
    }

    if (!payment) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
                <XCircle size={48} className="text-red-500" />

                <h2 className="mt-4 text-xl font-bold text-gray-900">
                    Payment Not Found
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                    The requested payment record could not be found.
                </p>

                <Link
                    href="/dashboard/payments"
                    className="mt-6 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700"
                >
                    Back to Payment History
                </Link>
            </div>
        );
    }

    const status = statusConfig[payment.status];
    const StatusIcon = status.icon;

    return (
        <main className="min-h-screen bg-[#f5faf5] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl">

                {/* Back Button */}
                <Link
                    href="/dashboard/payments"
                    className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-green-700"
                >
                    <ArrowLeft size={18} />
                    Back to Payment History
                </Link>

                {/* Header */}
                <div className="mb-6">
                    <p className="text-sm font-medium text-green-700">
                        Customer Dashboard
                    </p>

                    <h1 className="mt-1 text-3xl font-bold text-gray-900">
                        Payment Details
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        View your transaction information and payment status.
                    </p>
                </div>

                {/* Status Card */}
                <div className="mb-6 rounded-xl border border-gray-100 bg-white p-6 shadow-sm">
                    <div className="flex flex-col items-center text-center">
                        <div
                            className={`rounded-full p-4 ${status.style}`}
                        >
                            <StatusIcon size={32} />
                        </div>

                        <h2 className="mt-4 text-2xl font-bold text-gray-900">
                            {status.label}
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            {status.description}
                        </p>

                        <p className="mt-5 text-3xl font-bold text-gray-900">
                            ৳{payment.amount.toLocaleString("en-BD")}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                            {payment.currency}
                        </p>

                        {/* Download Receipt - PAID only */}
                        {payment.status === "PAID" && (
                            <button
                                onClick={handleDownloadReceipt}
                                disabled={downloading}
                                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                            >
                                {downloading ? (
                                    <>
                                        <Loader2
                                            size={18}
                                            className="animate-spin"
                                        />
                                        Downloading Receipt...
                                    </>
                                ) : (
                                    <>
                                        <Download size={18} />
                                        Download Receipt (PDF)
                                    </>
                                )}
                            </button>
                        )}
                    </div>
                </div>

                {/* Transaction Information */}
                <div className="overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm">
                    <div className="flex items-center gap-3 border-b border-gray-100 px-5 py-5 sm:px-6">
                        <div className="rounded-lg bg-green-100 p-2.5 text-green-700">
                            <FileText size={20} />
                        </div>

                        <div>
                            <h2 className="font-semibold text-gray-900">
                                Transaction Information
                            </h2>

                            <p className="text-xs text-gray-500">
                                Complete payment record
                            </p>
                        </div>
                    </div>

                    <div className="divide-y divide-gray-100 px-5 sm:px-6">

                        <DetailRow
                            label="Request Number"
                            value={
                                payment.wasteRequest?.requestNumber || "—"
                            }
                        />

                        <DetailRow
                            label="Transaction ID"
                            value={payment.transactionId}
                        />

                        <DetailRow
                            label="Payment Method"
                            value={payment.gateway}
                        />

                        <DetailRow
                            label="Payment Status"
                            value={
                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${status.style}`}
                                >
                                    {status.label}
                                </span>
                            }
                        />

                        <DetailRow
                            label="Payment Date"
                            value={formatDate(
                                payment.paidAt || payment.createdAt
                            )}
                        />

                        <DetailRow
                            label="Bank Transaction ID"
                            value={payment.bankTransactionId || "—"}
                        />

                        <DetailRow
                            label="Validation ID"
                            value={payment.validationId || "—"}
                        />

                        <DetailRow
                            label="Record Created"
                            value={formatDate(payment.createdAt)}
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-6 rounded-xl border border-green-100 bg-green-50 p-5">
                    <div className="flex items-start gap-3">
                        <CreditCard
                            size={22}
                            className="mt-0.5 shrink-0 text-green-700"
                        />

                        <div>
                            <h3 className="font-semibold text-gray-900">
                                Payment Information
                            </h3>

                            <p className="mt-1 text-sm leading-relaxed text-gray-600">
                                Keep your Transaction ID for future reference.
                                If you have any questions about this payment,
                                please contact the EcoLoop support team.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </main>
    );
}

function DetailRow({
    label,
    value,
}: {
    label: string;
    value: React.ReactNode;
}) {
    return (
        <div className="flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
            <span className="text-sm text-gray-500">{label}</span>

            <span className="break-all text-sm font-medium text-gray-900 sm:max-w-[65%] sm:text-right">
                {value}
            </span>
        </div>
    );
}