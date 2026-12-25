"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import { toast } from "sonner";
import {
    ArrowLeft,
    Loader2,
    UserRound,
    Mail,
    Phone,
    Banknote,
    ReceiptText,
    CalendarDays,
    CreditCard,
    Hash,
    AlertCircle,
} from "lucide-react";

interface Customer {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
}

interface WasteRequest {
    _id: string;
    requestNumber: string;
}

interface Payment {
    _id: string;
    transactionId: string;
    wasteRequest: WasteRequest | null;
    customer: Customer | null;
    amount: number;
    currency: string;
    status: "PENDING" | "PAID" | "FAILED";
    gateway: string;
    validationId?: string;
    bankTransactionId?: string;
    receiptNumber?: string;
    paidAt?: string;
    failedAt?: string;
    failureReason?: string;
    createdAt: string;
    updatedAt: string;
}

interface ApiResponse {
    success: boolean;
    message: string;
    data: Payment;
}

export default function AdminPaymentDetailsPage() {
    const params = useParams();
    const router = useRouter();

    const id = params.id as string;

    const [payment, setPayment] = useState<Payment | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchPaymentDetails = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await apiRequest<ApiResponse>(
                    `/api/admin/payments/${id}`
                );

                setPayment(response.data);
            } catch (err) {
                const message =
                    err instanceof Error
                        ? err.message
                        : "Failed to load payment details.";

                setError(message);
                toast.error(message);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchPaymentDetails();
        }
    }, [id]);

    const formatDate = (date?: string) => {
        if (!date) return "Not available";

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "Not available";
        }

        return parsedDate.toLocaleString("en-BD", {
            dateStyle: "long",
            timeStyle: "short",
        });
    };

    const formatCurrency = (amount: number, currency: string) => {
        return `${currency || "BDT"} ${Number(amount || 0).toLocaleString(
            "en-BD",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
        )}`;
    };

    const statusStyle: Record<string, string> = {
        PENDING: "bg-amber-100 text-amber-700",
        PAID: "bg-emerald-100 text-emerald-700",
        FAILED: "bg-red-100 text-red-700",
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
            </div>
        );
    }

    if (error || !payment) {
        return (
            <main className="p-4 sm:p-6">
                <button
                    onClick={() => router.back()}
                    className="mb-6 flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-sm text-red-600">
                    {error || "Payment not found."}
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-5xl space-y-6">

                {/* Header */}
                <div>
                    <button
                        onClick={() => router.back()}
                        className="mb-4 flex items-center gap-2 text-sm text-slate-500 transition hover:text-emerald-600"
                    >
                        <ArrowLeft size={18} />
                        Back to Request
                    </button>

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h1 className="text-2xl font-bold text-slate-800">
                                Payment Details
                            </h1>

                            <p className="mt-1 text-sm text-slate-500">
                                Transaction information and payment records
                            </p>
                        </div>

                        <span
                            className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${statusStyle[payment.status] || "bg-slate-100 text-slate-600"}`}
                        >
                            {payment.status}
                        </span>
                    </div>
                </div>

                {/* Payment Summary */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm text-slate-500">
                                Payment Amount
                            </p>

                            <h2 className="mt-2 text-3xl font-bold text-slate-800">
                                {formatCurrency(
                                    payment.amount,
                                    payment.currency
                                )}
                            </h2>
                        </div>

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                            <Banknote size={28} />
                        </div>
                    </div>

                    <div className="mt-6 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
                        <InfoItem
                            icon={<Hash size={17} />}
                            label="Transaction ID"
                            value={payment.transactionId}
                        />

                        <InfoItem
                            icon={<ReceiptText size={17} />}
                            label="Receipt Number"
                            value={payment.receiptNumber || "Not available"}
                        />

                        <InfoItem
                            icon={<CreditCard size={17} />}
                            label="Payment Gateway"
                            value={payment.gateway || "Not available"}
                        />

                        <InfoItem
                            icon={<CalendarDays size={17} />}
                            label="Created At"
                            value={formatDate(payment.createdAt)}
                        />
                    </div>
                </section>

                {/* Customer Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <SectionHeading
                        icon={<UserRound size={21} />}
                        title="Customer Information"
                    />

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <InfoItem
                            icon={<UserRound size={17} />}
                            label="Customer Name"
                            value={payment.customer?.name || "Unknown Customer"}
                        />

                        <InfoItem
                            icon={<Mail size={17} />}
                            label="Email Address"
                            value={payment.customer?.email || "Not available"}
                        />

                        <InfoItem
                            icon={<Phone size={17} />}
                            label="Phone Number"
                            value={
                                payment.customer?.phoneNumber ||
                                "Not available"
                            }
                        />
                    </div>
                </section>

                {/* Request Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <SectionHeading
                        icon={<ReceiptText size={21} />}
                        title="Collection Request"
                    />

                    <InfoItem
                        icon={<Hash size={17} />}
                        label="Request Number"
                        value={
                            payment.wasteRequest?.requestNumber ||
                            "Not available"
                        }
                    />
                </section>

                {/* Gateway Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <SectionHeading
                        icon={<CreditCard size={21} />}
                        title="Gateway Information"
                    />

                    <div className="grid gap-5 sm:grid-cols-2">
                        <InfoItem
                            icon={<Hash size={17} />}
                            label="Validation ID"
                            value={payment.validationId || "Not available"}
                        />

                        <InfoItem
                            icon={<Hash size={17} />}
                            label="Bank Transaction ID"
                            value={
                                payment.bankTransactionId || "Not available"
                            }
                        />
                    </div>
                </section>

                {/* Payment Timeline */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <SectionHeading
                        icon={<CalendarDays size={21} />}
                        title="Payment Timeline"
                    />

                    <div className="space-y-5">
                        <InfoItem
                            icon={<CalendarDays size={17} />}
                            label="Payment Created"
                            value={formatDate(payment.createdAt)}
                        />

                        {payment.paidAt && (
                            <InfoItem
                                icon={<CalendarDays size={17} />}
                                label="Paid At"
                                value={formatDate(payment.paidAt)}
                            />
                        )}

                        {payment.failedAt && (
                            <InfoItem
                                icon={<CalendarDays size={17} />}
                                label="Failed At"
                                value={formatDate(payment.failedAt)}
                            />
                        )}
                    </div>

                    {payment.status === "FAILED" && (
                        <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4">
                            <div className="flex items-center gap-2 text-sm font-semibold text-red-700">
                                <AlertCircle size={18} />
                                Payment Failure Reason
                            </div>

                            <p className="mt-2 break-words text-sm text-red-600">
                                {payment.failureReason ||
                                    "No failure reason provided."}
                            </p>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

function SectionHeading({
    icon,
    title,
}: {
    icon: React.ReactNode;
    title: string;
}) {
    return (
        <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                {icon}
            </div>

            <h2 className="text-lg font-semibold text-slate-800">
                {title}
            </h2>
        </div>
    );
}

function InfoItem({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
}) {
    return (
        <div className="flex min-w-0 items-start gap-3">
            <div className="mt-0.5 shrink-0 text-slate-400">
                {icon}
            </div>

            <div className="min-w-0">
                <p className="text-xs text-slate-400">{label}</p>

                <p className="mt-1 break-all text-sm font-medium text-slate-700">
                    {value}
                </p>
            </div>
        </div>
    );
}