"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
    ArrowLeft,
    CalendarDays,
    MapPin,
    Package,
    UserRound,
    Wallet,
    Scale,
    Clock3,
    FileText,
    Recycle,
    CheckCircle2,
    CreditCard,
    Loader2,
    Mail,
    Phone,
    XCircle,
} from "lucide-react";
import { toast } from "sonner";

import { apiRequest } from "@/lib/api";

interface RequestItem {
    category: string;
    categoryName: string;
    estimatedWeight: number;
    actualWeight?: number;
    pricePerKg: number;
    description?: string;
    recyclableWeight?: number;
    nonRecyclableWeight?: number;
    processingNotes?: string;
    processingStatus?: string;
}

interface OperatorInfo {
    name?: string;
    email?: string;
    phoneNumber?: string;
}

interface RequestDetails {
    _id: string;
    requestNumber: string;
    items: RequestItem[];
    pickupAddress: string;
    contactPhone: string;
    city: string;
    preferredPickupDate: string;
    preferredTimeSlot: string;
    scheduledPickupDate?: string;
    scheduledTimeSlot?: string;
    estimatedFee: number;
    finalFee?: number;
    status: string;
    paymentStatus: string;
    rejectionReason?: string;
    collectionNotes?: string;
    collectionDate?: string;
    assignedOperator?: string | OperatorInfo;
    createdAt: string;
}

interface RequestDetailsResponse {
    success: boolean;
    message: string;
    data: RequestDetails;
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

function formatDate(date?: string) {
    if (!date) return "Not available";

    return new Date(date).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function formatStatus(status: string) {
    return status.replaceAll("_", " ");
}

export default function RequestDetailsPage() {
    const params = useParams<{ id: string }>();
    const [request, setRequest] = useState<RequestDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [paymentLoading, setPaymentLoading] = useState(false);
    const [cancellationLoading, setCancellationLoading] = useState(false);

    useEffect(() => {
        async function loadRequestDetails() {
            try {
                // Check pending payment status first
                try {
                    const paymentResponse = await apiRequest<{
                        success: boolean;
                        message: string;
                        data: {
                            requestStatus: string;
                            paymentStatus: string;
                        };
                    }>(`/api/payments/request/${params.id}/status`);

                    // Fetch updated request details
                    const response =
                        await apiRequest<RequestDetailsResponse>(
                            `/api/waste-requests/${params.id}`
                        );

                    setRequest({
                        ...response.data,
                        status: paymentResponse.data.requestStatus,
                        paymentStatus: paymentResponse.data.paymentStatus,
                    });
                } catch {
                    // If payment verification is temporarily unavailable,
                    // still load the request details.
                    const response =
                        await apiRequest<RequestDetailsResponse>(
                            `/api/waste-requests/${params.id}`
                        );

                    setRequest(response.data);
                }
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to load request details."
                );
            } finally {
                setLoading(false);
            }
        }

        if (params.id) {
            loadRequestDetails();
        }
    }, [params.id]);

    const cancellableStatuses = ["REQUESTED", "APPROVED", "SCHEDULED"];
    const canCancelRequest = request
        ? cancellableStatuses.includes(request.status)
        : false;

    const handleCancelRequest = async () => {
        if (!request || !canCancelRequest || cancellationLoading) return;

        const confirmed = window.confirm(
            `Are you sure you want to cancel collection request ${request.requestNumber}? This action cannot be undone.`
        );

        if (!confirmed) return;

        try {
            setCancellationLoading(true);

            const response = await apiRequest<{
                success: boolean;
                message: string;
                data: RequestDetails;
            }>(`/api/waste-requests/${params.id}/cancel`, {
                method: "PATCH",
            });

            setRequest((previous) =>
                previous
                    ? {
                        ...previous,
                        ...response.data,
                        status: "CANCELLED",
                        paymentStatus: "UNPAID",
                    }
                    : previous
            );

            toast.success(response.message || "Request cancelled successfully!");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to cancel the collection request."
            );
        } finally {
            setCancellationLoading(false);
        }
    };

    const handlePayment = async () => {
        try {
            setPaymentLoading(true);

            // Let the backend reconcile any existing pending transaction
            // before deciding whether a new payment session can be created.
            const response = await apiRequest<{
                success: boolean;
                message: string;
                data: {
                    transactionId: string;
                    amount: number;
                    gatewayUrl: string;
                };
            }>(`/api/payments/initiate/${params.id}`, {
                method: "POST",
            });

            if (!response.data.gatewayUrl) {
                throw new Error(
                    response.message || "Payment gateway URL not found!"
                );
            }

            window.location.href = response.data.gatewayUrl;
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Payment operation failed!"
            );

            // Refresh the displayed payment state after the backend response.
            try {
                const statusResponse = await apiRequest<{
                    success: boolean;
                    message: string;
                    data: {
                        requestStatus: string;
                        paymentStatus: string;
                    };
                }>(`/api/payments/request/${params.id}/status`);

                setRequest((previous) =>
                    previous
                        ? {
                            ...previous,
                            status: statusResponse.data.requestStatus,
                            paymentStatus: statusResponse.data.paymentStatus,
                        }
                        : previous
                );
            } catch {
                // Keep the currently displayed request data if refresh fails.
            }
        } finally {
            setPaymentLoading(false);
        }
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-[#f5faf5] px-4 py-10 sm:px-6">
                <div className="mx-auto max-w-6xl space-y-5">
                    <div className="h-8 w-48 animate-pulse rounded-lg bg-gray-200" />
                    <div className="h-36 animate-pulse rounded-2xl bg-white" />
                    <div className="h-64 animate-pulse rounded-2xl bg-white" />
                </div>
            </main>
        );
    }

    if (!request) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center bg-[#f5faf5] px-4">
                <div className="text-center">
                    <Package className="mx-auto text-gray-300" size={45} />

                    <h2 className="mt-4 text-xl font-bold text-gray-800">
                        Request Not Found
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        The requested collection details could not be found.
                    </p>

                    <Link
                        href="/dashboard/requests"
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                    >
                        <ArrowLeft size={16} />
                        Back to Requests
                    </Link>
                </div>
            </main>
        );
    }

    const operator =
        typeof request.assignedOperator === "object"
            ? request.assignedOperator
            : null;

    const totalEstimatedWeight = request.items.reduce(
        (total, item) => total + item.estimatedWeight,
        0
    );

    const totalActualWeight = request.items.reduce(
        (total, item) => total + (item.actualWeight || 0),
        0
    );

    const totalRecyclableWeight = request.items.reduce(
        (total, item) => total + (item.recyclableWeight || 0),
        0
    );

    const totalNonRecyclableWeight = request.items.reduce(
        (total, item) => total + (item.nonRecyclableWeight || 0),
        0
    );

    const timeline = [
        {
            label: "Request Submitted",
            date: request.createdAt,
            completed: true,
        },
        {
            label: "Request Approved",
            date: undefined,
            completed: [
                "APPROVED",
                "SCHEDULED",
                "COLLECTED",
                "AWAITING_PAYMENT",
                "PAID",
                "COMPLETED",
            ].includes(request.status),
        },
        {
            label: "Pickup Scheduled",
            date: request.scheduledPickupDate,
            completed: Boolean(request.scheduledPickupDate),
        },
        {
            label: "Waste Collected",
            date: request.collectionDate,
            completed: Boolean(request.collectionDate),
        },
        {
            label: "Payment Completed",
            date: undefined,
            completed: request.paymentStatus === "PAID",
        },
        {
            label: "Request Completed",
            date: undefined,
            completed: request.status === "COMPLETED",
        },
    ];

    return (
        <main className="min-h-screen bg-[#f5faf5] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl space-y-7">

                {/* Back Button */}
                <Link
                    href="/dashboard/requests"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-green-600"
                >
                    <ArrowLeft size={17} />
                    Back to My Requests
                </Link>

                {/* Request Header */}
                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">
                                Collection Request
                            </p>

                            <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                                {request.requestNumber}
                            </h1>

                            <p className="mt-2 text-sm text-gray-500">
                                Submitted on {formatDate(request.createdAt)}
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <span
                                className={`rounded-full px-4 py-2 text-xs font-bold ${statusStyles[request.status] ||
                                    "bg-gray-100 text-gray-600"
                                    }`}
                            >
                                {formatStatus(request.status)}
                            </span>

                            <span
                                className={`rounded-full px-4 py-2 text-xs font-bold ${request.paymentStatus === "PAID"
                                    ? "bg-green-50 text-green-700"
                                    : "bg-orange-50 text-orange-700"
                                    }`}
                            >
                                Payment: {formatStatus(request.paymentStatus)}
                            </span>

                            {canCancelRequest && (
                                <button
                                    type="button"
                                    onClick={handleCancelRequest}
                                    disabled={cancellationLoading}
                                    className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 transition hover:border-red-300 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {cancellationLoading ? (
                                        <Loader2 size={15} className="animate-spin" />
                                    ) : (
                                        <XCircle size={15} />
                                    )}
                                    {cancellationLoading ? "Cancelling..." : "Cancel Request"}
                                </button>
                            )}
                        </div>
                    </div>
                </section>

                {/* Summary Cards */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                        {
                            label: "Estimated Weight",
                            value: `${totalEstimatedWeight} kg`,
                            icon: Scale,
                        },
                        {
                            label: "Actual Weight",
                            value: `${totalActualWeight} kg`,
                            icon: Package,
                        },
                        {
                            label: "Estimated Fee",
                            value: `৳${request.estimatedFee.toLocaleString()}`,
                            icon: Wallet,
                        },
                        {
                            label: "Final Fee",
                            value:
                                request.finalFee !== undefined
                                    ? `৳${request.finalFee.toLocaleString()}`
                                    : "Not available",
                            icon: CheckCircle2,
                        },
                    ].map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.label}
                                className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                            >
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                                    <Icon size={20} />
                                </div>

                                <p className="mt-4 text-sm text-gray-500">
                                    {item.label}
                                </p>

                                <h3 className="mt-1 text-xl font-bold text-gray-900">
                                    {item.value}
                                </h3>
                            </div>
                        );
                    })}
                </section>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                    <div className="space-y-6 lg:col-span-2">

                        {/* Waste Details */}
                        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
                                    <Package size={20} />
                                </div>

                                <div>
                                    <h2 className="font-bold text-gray-900">
                                        Waste Details
                                    </h2>

                                    <p className="text-xs text-gray-500">
                                        Requested waste categories and weights
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {request.items.map((item, index) => (
                                    <div
                                        key={`${item.category}-${index}`}
                                        className="rounded-xl border border-gray-100 bg-gray-50 p-4"
                                    >
                                        <h3 className="font-semibold text-gray-900">
                                            {item.categoryName}
                                        </h3>

                                        {item.description && (
                                            <p className="mt-1 text-sm text-gray-500">
                                                {item.description}
                                            </p>
                                        )}

                                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Estimated Weight
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-gray-800">
                                                    {item.estimatedWeight} kg
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Actual Weight
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-gray-800">
                                                    {item.actualWeight !== undefined
                                                        ? `${item.actualWeight} kg`
                                                        : "Not available"}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-gray-500">
                                                    Price per KG
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-gray-800">
                                                    ৳{item.pricePerKg}
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Pickup Information */}
                        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                            <div className="mb-5 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                    <MapPin size={20} />
                                </div>

                                <h2 className="font-bold text-gray-900">
                                    Pickup Information
                                </h2>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <p className="text-xs text-gray-500">
                                        Pickup Address
                                    </p>

                                    <p className="mt-1 text-sm font-medium text-gray-800">
                                        {request.pickupAddress}
                                    </p>

                                    <div className="mt-4">
                                        <p className="text-xs text-gray-500">
                                            Contact Phone
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-800">
                                            {request.contactPhone || "Not available"}
                                        </p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    <div>
                                        <p className="text-xs text-gray-500">
                                            City
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-800">
                                            {request.city}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Preferred Pickup Date
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-800">
                                            {formatDate(request.preferredPickupDate)}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Preferred Time
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-800">
                                            {request.preferredTimeSlot}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Scheduled Pickup
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-800">
                                            {request.scheduledPickupDate
                                                ? formatDate(request.scheduledPickupDate)
                                                : "Not scheduled yet"}
                                        </p>
                                    </div>
                                </div>

                                {request.scheduledTimeSlot && (
                                    <div>
                                        <p className="text-xs text-gray-500">
                                            Scheduled Time
                                        </p>

                                        <p className="mt-1 text-sm font-medium text-gray-800">
                                            {request.scheduledTimeSlot}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Operator Information */}
                        <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                            <div className="flex items-center gap-3 border-b border-gray-100 p-5 sm:p-6">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                                    <UserRound size={21} />
                                </div>

                                <div>
                                    <h2 className="font-bold text-gray-900">
                                        Operator Information
                                    </h2>
                                    <p className="mt-0.5 text-xs text-gray-500">
                                        Your assigned collection operator
                                    </p>
                                </div>
                            </div>

                            {operator ? (
                                <div className="space-y-4 p-5 sm:p-6">
                                    {/* Operator Name */}
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500">
                                            <UserRound size={18} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-gray-500">
                                                Full Name
                                            </p>
                                            <p className="mt-1 truncate text-sm font-semibold text-gray-800">
                                                {operator.name || "Not available"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Operator Email */}
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500">
                                            <Mail size={18} />
                                        </div>

                                        <div className="min-w-0">
                                            <p className="text-xs text-gray-500">
                                                Email Address
                                            </p>
                                            <p className="mt-1 break-all text-sm font-medium text-gray-800">
                                                {operator.email || "Not available"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Operator Phone */}
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-500">
                                            <Phone size={18} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-xs text-gray-500">
                                                Phone Number
                                            </p>
                                            <p className="mt-1 text-sm font-semibold text-gray-800">
                                                {operator.phoneNumber || "Not available"}
                                            </p>
                                        </div>

                                        {operator.phoneNumber && (
                                            <a
                                                href={`tel:${operator.phoneNumber}`}
                                                className="shrink-0 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 transition hover:bg-green-100"
                                            >
                                                Call
                                            </a>
                                        )}
                                    </div>
                                </div>
                            ) : (
                                <div className="p-6 text-center">
                                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-50 text-gray-400">
                                        <UserRound size={22} />
                                    </div>

                                    <p className="mt-3 text-sm font-semibold text-gray-700">
                                        No Operator Assigned Yet
                                    </p>

                                    <p className="mx-auto mt-1 max-w-xs text-xs leading-5 text-gray-500">
                                        Your collection operator's contact information will
                                        appear here once an operator has been assigned.
                                    </p>
                                </div>
                            )}
                        </section>

                        {/* Collection Notes */}
                        {request.collectionNotes && (
                            <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                <div className="mb-4 flex items-center gap-3">
                                    <FileText className="text-green-600" size={20} />

                                    <h2 className="font-bold text-gray-900">
                                        Collection Notes
                                    </h2>
                                </div>

                                <p className="text-sm leading-7 text-gray-600">
                                    {request.collectionNotes}
                                </p>
                            </section>
                        )}

                        {/* Recycling Summary */}
                        {request.items.some(
                            (item) => item.processingStatus === "PROCESSED"
                        ) && (
                                <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                    <div className="mb-5 flex items-center gap-3">
                                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                                            <Recycle size={20} />
                                        </div>

                                        <h2 className="font-bold text-gray-900">
                                            Recycling Summary
                                        </h2>
                                    </div>

                                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                        <div className="rounded-xl bg-green-50 p-4">
                                            <p className="text-sm text-green-700">
                                                Recyclable Waste
                                            </p>

                                            <p className="mt-2 text-xl font-bold text-green-800">
                                                {totalRecyclableWeight} kg
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-orange-50 p-4">
                                            <p className="text-sm text-orange-700">
                                                Non-Recyclable Waste
                                            </p>

                                            <p className="mt-2 text-xl font-bold text-orange-800">
                                                {totalNonRecyclableWeight} kg
                                            </p>
                                        </div>
                                    </div>
                                </section>
                            )}
                    </div>

                    {/* Right Column */}
                    <div className="space-y-6">

                        {/* Fee Information */}
                        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                            <div className="mb-5 flex items-center gap-3">
                                <Wallet className="text-green-600" size={20} />

                                <h2 className="font-bold text-gray-900">
                                    Fee Information
                                </h2>
                            </div>

                            <div className="space-y-4">
                                {/* Estimated Fee */}
                                <div className="flex justify-between gap-3 text-sm">
                                    <span className="text-gray-500">
                                        Estimated Fee
                                    </span>

                                    <span className="font-semibold text-gray-800">
                                        ৳{request.estimatedFee.toLocaleString()}
                                    </span>
                                </div>

                                {/* Final Fee */}
                                <div className="flex justify-between gap-3 text-sm">
                                    <span className="text-gray-500">
                                        Final Fee
                                    </span>

                                    <span className="font-semibold text-gray-800">
                                        {request.finalFee !== undefined
                                            ? `৳${request.finalFee.toLocaleString()}`
                                            : "Not available"}
                                    </span>
                                </div>

                                {/* Payment Status */}
                                <div className="border-t border-gray-100 pt-4">
                                    <p className="text-xs text-gray-500">
                                        Payment Status
                                    </p>

                                    <span
                                        className={`mt-2 inline-block rounded-full px-3 py-1.5 text-xs font-bold ${request.paymentStatus === "PAID"
                                            ? "bg-green-50 text-green-700"
                                            : request.paymentStatus === "PENDING"
                                                ? "bg-amber-50 text-amber-700"
                                                : request.paymentStatus === "FAILED"
                                                    ? "bg-red-50 text-red-700"
                                                    : "bg-orange-50 text-orange-700"
                                            }`}
                                    >
                                        {formatStatus(request.paymentStatus)}
                                    </span>
                                </div>

                                {/* Payment Action */}
                                {request.status === "AWAITING_PAYMENT" &&
                                    request.paymentStatus !== "PAID" && (
                                        <div className="mt-5">
                                            <button
                                                onClick={handlePayment}
                                                disabled={paymentLoading}
                                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {paymentLoading ? (
                                                    <>
                                                        <Loader2
                                                            size={18}
                                                            className="animate-spin"
                                                        />
                                                        Processing...
                                                    </>
                                                ) : request.paymentStatus === "PENDING" ? (
                                                    <>
                                                        <Clock3 size={18} />
                                                        Retry Payment
                                                    </>
                                                ) : request.paymentStatus === "FAILED" ? (
                                                    <>
                                                        <CreditCard size={18} />
                                                        Retry Payment
                                                    </>
                                                ) : (
                                                    <>
                                                        <CreditCard size={18} />
                                                        Pay Now
                                                    </>
                                                )}
                                            </button>

                                            {/* Pending Information */}
                                            {request.paymentStatus === "PENDING" && (
                                                <p className="mt-2 text-center text-xs leading-5 text-amber-600">
                                                    Payment status is being reconciled. Please try again if the payment was unsuccessful.
                                                </p>
                                            )}

                                            {/* Failed Information */}
                                            {request.paymentStatus === "FAILED" && (
                                                <p className="mt-2 text-center text-xs leading-5 text-red-500">
                                                    Your previous payment was unsuccessful.
                                                    You can retry your payment.
                                                </p>
                                            )}
                                        </div>
                                    )}

                                {/* Paid Information */}
                                {request.paymentStatus === "PAID" && (
                                    <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-green-50 px-5 py-3 text-sm font-bold text-green-700">
                                        <CheckCircle2 size={18} />
                                        Payment Completed
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Request Timeline */}
                        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                            <div className="mb-6 flex items-center gap-3">
                                <Clock3 className="text-green-600" size={20} />

                                <h2 className="font-bold text-gray-900">
                                    Request Timeline
                                </h2>
                            </div>

                            <div className="space-y-6">
                                {timeline.map((item, index) => (
                                    <div
                                        key={item.label}
                                        className="relative flex gap-3"
                                    >
                                        {index !== timeline.length - 1 && (
                                            <div className="absolute left-[11px] top-7 h-9 w-px bg-gray-200" />
                                        )}

                                        <div
                                            className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${item.completed
                                                ? "bg-green-100 text-green-600"
                                                : "bg-gray-100 text-gray-400"
                                                }`}
                                        >
                                            <CheckCircle2 size={15} />
                                        </div>

                                        <div>
                                            <p
                                                className={`text-sm font-semibold ${item.completed
                                                    ? "text-gray-800"
                                                    : "text-gray-400"
                                                    }`}
                                            >
                                                {item.label}
                                            </p>

                                            {item.date && (
                                                <p className="mt-1 text-xs text-gray-500">
                                                    {formatDate(item.date)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Request Date */}
                        <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                            <CalendarDays className="shrink-0 text-green-600" size={21} />

                            <div>
                                <p className="text-xs text-gray-500">
                                    Request Created
                                </p>

                                <p className="mt-1 text-sm font-semibold text-gray-800">
                                    {formatDate(request.createdAt)}
                                </p>
                            </div>
                        </div>

                        {request.rejectionReason && (
                            <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
                                <h3 className="text-sm font-bold text-red-700">
                                    Rejection Reason
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-red-600">
                                    {request.rejectionReason}
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}