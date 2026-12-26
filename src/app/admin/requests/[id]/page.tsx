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
    MapPin,
    CalendarDays,
    Clock,
    Package,
    Banknote,
    Truck,
    Image as ImageIcon,
    FileText,
    Trash2,
    ExternalLink,
    XCircle,
} from "lucide-react";

interface Customer {
    id: string;
    name: string;
    email: string;
}

interface Operator {
    id: string;
    name: string;
    email: string;
}

interface OperatorOption {
    _id: string;
    userId: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;
}

interface WasteItem {
    categoryName: string;
    estimatedWeight: number;
    actualWeight?: number;
    recyclableWeight?: number;
    nonRecyclableWeight?: number;
    pricePerKg: number;
    description?: string;
    image?: string;
}

interface WasteRequest {
    _id: string;
    requestNumber: string;
    customer: Customer | null;
    assignedOperator: Operator | null;
    items: WasteItem[];
    pickupAddress: string;
    contactPhone: string;
    city: string;
    preferredPickupDate: string;
    preferredTimeSlot: string;
    scheduledPickupDate?: string;
    scheduledTimeSlot?: string;
    additionalInstructions?: string;
    status: string;
    paymentStatus: string;
    paymentId: string | null; // এখানে যোগ করুন
    estimatedFee: number;
    finalFee?: number;
    rejectionReason?: string;
    collectionProof?: string;
    collectionNotes?: string;
    collectionDate?: string;
    createdAt: string;
}

interface ApiResponse {
    success: boolean;
    message: string;
    data: WasteRequest;
}

export default function AdminRequestDetailsPage() {
    const params = useParams();
    const router = useRouter();

    const id = params.id as string;

    const [request, setRequest] = useState<WasteRequest | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [operators, setOperators] = useState<OperatorOption[]>([]);
    const [selectedOperator, setSelectedOperator] = useState("");
    const [loadingOperators, setLoadingOperators] = useState(false);
    const [approving, setApproving] = useState(false);

    const [rejectionReason, setRejectionReason] = useState("");
    const [rejecting, setRejecting] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [cancelling, setCancelling] = useState(false);
    const [showCancelModal, setShowCancelModal] = useState(false);

    const fetchActiveOperators = async () => {
        try {
            setLoadingOperators(true);

            const response = await apiRequest<{
                success: boolean;
                data: OperatorOption[];
            }>("/api/operators?status=active&limit=100");

            setOperators(response.data);
        } catch (error) {
            console.error("Failed to load operators:", error);
        } finally {
            setLoadingOperators(false);
        }
    };

    useEffect(() => {
        if (
            request?.status === "REQUESTED" ||
            request?.status === "APPROVED" ||
            request?.status === "SCHEDULED"
        ) {
            fetchActiveOperators();
        }
    }, [request?.status]);

    const fetchRequestDetails = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await apiRequest<ApiResponse>(
                `/api/admin/waste-requests/${id}`
            );

            setRequest(response.data);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load request details."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (id) {
            fetchRequestDetails();
        }
    }, [id]);

    const handleApprove = async () => {
        if (!selectedOperator) return;

        try {
            setApproving(true);

            const response = await apiRequest<{
                success: boolean;
                message: string;
            }>(
                `/api/admin/waste-requests/${id}/approve`,
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        operatorId: selectedOperator,
                    }),
                }
            );

            if (response.success) {
                toast.success("Request approved and operator assigned successfully!");

                setSelectedOperator("");
                await fetchRequestDetails();
            }
        } catch (error) {
            console.error("Failed to approve request:", error);
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to approve request. Please try again."
            );
        } finally {
            setApproving(false);
        }
    };

    const handleReassign = async () => {
        if (!selectedOperator) {
            toast.error("Please select an operator.");
            return;
        }

        try {
            setApproving(true);

            const response = await apiRequest<{
                success: boolean;
                message: string;
            }>(`/api/admin/waste-requests/${id}/reassign`, {
                method: "PATCH",
                body: JSON.stringify({
                    operatorId: selectedOperator,
                }),
            });

            if (response.success) {
                toast.success("Operator reassigned successfully!");
                setSelectedOperator("");
                await fetchRequestDetails();
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to reassign operator."
            );
        } finally {
            setApproving(false);
        }
    };

    const handleReject = async () => {
        if (!rejectionReason.trim()) {
            toast.error("Please enter a rejection reason.");
            return;
        }

        try {
            setRejecting(true);

            const response = await apiRequest<{
                success: boolean;
                message: string;
            }>(`/api/admin/waste-requests/${id}/reject`, {
                method: "PATCH",
                body: JSON.stringify({
                    rejectionReason: rejectionReason.trim(),
                }),
            });

            if (response.success) {
                toast.success("Request rejected successfully!");
                setRejectionReason("");
                await fetchRequestDetails();
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to reject request."
            );
        } finally {
            setRejecting(false);
        }
    };

    // Cancel Waste Request (admin, before collection starts)
    const handleCancel = async () => {
        try {
            setCancelling(true);

            const response = await apiRequest<{
                success: boolean;
                message: string;
            }>(`/api/admin/waste-requests/${id}/cancel`, {
                method: "PATCH",
            });

            if (response.success) {
                toast.success("Collection request cancelled successfully!");
                setShowCancelModal(false);
                await fetchRequestDetails();
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to cancel collection request."
            );
        } finally {
            setCancelling(false);
        }
    };

    // Delete Waste Request
    const handleDelete = async () => {
        try {
            setDeleting(true);

            const response = await apiRequest<{
                success: boolean;
                message: string;
            }>(`/api/admin/waste-requests/${id}`, {
                method: "DELETE",
            });

            if (response.success) {
                toast.success("Collection request deleted successfully!");
                router.push("/admin/requests");
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to delete collection request."
            );
        } finally {
            setDeleting(false);
        }
    };

    const formatDate = (date?: string) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-BD", {
            day: "numeric",
            month: "long",
            year: "numeric",
        });
    };

    const formatCurrency = (amount?: number) => {
        return `৳${(amount ?? 0).toLocaleString("en-BD")}`;
    };

    const statusColor = (status: string) => {
        const colors: Record<string, string> = {
            REQUESTED: "bg-amber-100 text-amber-700",
            APPROVED: "bg-blue-100 text-blue-700",
            REJECTED: "bg-red-100 text-red-700",
            SCHEDULED: "bg-indigo-100 text-indigo-700",
            COLLECTED: "bg-purple-100 text-purple-700",
            AWAITING_PAYMENT: "bg-orange-100 text-orange-700",
            PAID: "bg-emerald-100 text-emerald-700",
            COMPLETED: "bg-green-100 text-green-700",
            CANCELLED: "bg-slate-100 text-slate-600",
        };

        return colors[status] || "bg-slate-100 text-slate-600";
    };

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
            </div>
        );
    }

    if (error || !request) {
        return (
            <main className="p-6">
                <button
                    onClick={() => router.back()}
                    className="mb-6 flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-600"
                >
                    <ArrowLeft size={18} />
                    Back
                </button>

                <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
                    {error || "Waste request not found."}
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-6">

                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <button
                            onClick={() => router.back()}
                            className="mb-3 flex items-center gap-2 text-sm text-slate-500 hover:text-emerald-600"
                        >
                            <ArrowLeft size={18} />
                            Back
                        </button>

                        <h1 className="text-2xl font-bold text-slate-800">
                            Request Details
                        </h1>

                        <p className="mt-1 text-sm text-slate-500">
                            {request.requestNumber}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <span
                            className={`rounded-full px-4 py-2 text-xs font-semibold ${statusColor(request.status)}`}
                        >
                            {request.status.replaceAll("_", " ")}
                        </span>

                        <span
                            className={`rounded-full px-4 py-2 text-xs font-semibold ${request.paymentStatus === "PAID"
                                ? "bg-emerald-100 text-emerald-700"
                                : "bg-amber-100 text-amber-700"
                                }`}
                        >
                            {request.paymentStatus}
                        </span>
                    </div>
                </div>

                {/* Customer Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                            <UserRound size={21} />
                        </div>

                        <h2 className="text-lg font-semibold text-slate-800">
                            Customer Information
                        </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <InfoItem
                            icon={<UserRound size={17} />}
                            label="Customer Name"
                            value={request.customer?.name || "Unknown Customer"}
                        />

                        <InfoItem
                            icon={<Mail size={17} />}
                            label="Email Address"
                            value={request.customer?.email || "Not available"}
                        />

                        <InfoItem
                            icon={<Phone size={17} />}
                            label="Contact Number"
                            value={request.contactPhone}
                        />
                    </div>
                </section>

                {/* Pickup Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                            <MapPin size={21} />
                        </div>

                        <h2 className="text-lg font-semibold text-slate-800">
                            Pickup Information
                        </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        <InfoItem
                            icon={<MapPin size={17} />}
                            label="Pickup Address"
                            value={request.pickupAddress}
                        />

                        <InfoItem
                            icon={<MapPin size={17} />}
                            label="City / Area"
                            value={request.city}
                        />

                        <InfoItem
                            icon={<CalendarDays size={17} />}
                            label="Preferred Pickup Date"
                            value={formatDate(request.preferredPickupDate)}
                        />

                        <InfoItem
                            icon={<Clock size={17} />}
                            label="Preferred Time Slot"
                            value={request.preferredTimeSlot}
                        />

                        <InfoItem
                            icon={<CalendarDays size={17} />}
                            label="Scheduled Pickup Date"
                            value={formatDate(request.scheduledPickupDate)}
                        />

                        <InfoItem
                            icon={<Clock size={17} />}
                            label="Scheduled Time Slot"
                            value={request.scheduledTimeSlot || "Not scheduled"}
                        />
                    </div>

                    {request.additionalInstructions && (
                        <div className="mt-6 rounded-xl bg-slate-50 p-4">
                            <p className="mb-2 text-xs font-semibold uppercase text-slate-400">
                                Additional Instructions
                            </p>

                            <p className="text-sm text-slate-700">
                                {request.additionalInstructions}
                            </p>
                        </div>
                    )}
                </section>

                {/* Waste Items */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-teal-50 p-3 text-teal-600">
                            <Package size={21} />
                        </div>

                        <h2 className="text-lg font-semibold text-slate-800">
                            Waste Categories
                        </h2>
                    </div>

                    <div className="space-y-4">
                        {request.items.map((item, index) => (
                            <div
                                key={index}
                                className="rounded-xl border border-slate-200 p-4"
                            >
                                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                                    <div>
                                        <h3 className="font-semibold text-slate-800">
                                            {item.categoryName}
                                        </h3>

                                        {item.description && (
                                            <p className="mt-1 text-sm text-slate-500">
                                                {item.description}
                                            </p>
                                        )}
                                    </div>

                                    <span className="rounded-lg bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
                                        {formatCurrency(item.pricePerKg)} / kg
                                    </span>
                                </div>

                                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                                    <WeightItem
                                        label="Estimated"
                                        value={item.estimatedWeight}
                                    />

                                    <WeightItem
                                        label="Actual"
                                        value={item.actualWeight}
                                    />

                                    <WeightItem
                                        label="Recyclable"
                                        value={item.recyclableWeight}
                                    />

                                    <WeightItem
                                        label="Non-Recyclable"
                                        value={item.nonRecyclableWeight}
                                    />
                                </div>

                                {item.image && (
                                    <div className="mt-4">
                                        <p className="mb-2 text-xs font-medium text-slate-500">
                                            Waste Image
                                        </p>

                                        <a
                                            href={item.image}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            <img
                                                src={item.image}
                                                alt={item.categoryName}
                                                className="h-32 w-32 rounded-xl border border-slate-200 object-cover"
                                            />
                                        </a>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>

                {/* Assigned Operator */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
                            <Truck size={21} />
                        </div>

                        <h2 className="text-lg font-semibold text-slate-800">
                            Assigned Operator
                        </h2>
                    </div>

                    {request.assignedOperator ? (
                        <div className="grid gap-5 sm:grid-cols-2">
                            <InfoItem
                                icon={<UserRound size={17} />}
                                label="Operator Name"
                                value={request.assignedOperator.name}
                            />

                            <InfoItem
                                icon={<Mail size={17} />}
                                label="Operator Email"
                                value={request.assignedOperator.email}
                            />
                        </div>
                    ) : (
                        <p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-700">
                            No operator has been assigned yet.
                        </p>
                    )}

                    {/* Reassign Operator */}
                    {(request.status === "APPROVED" ||
                        request.status === "SCHEDULED") && (
                            <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                                <h3 className="font-semibold text-slate-800">
                                    Reassign Operator
                                </h3>

                                <select
                                    value={selectedOperator}
                                    onChange={(e) => setSelectedOperator(e.target.value)}
                                    disabled={loadingOperators || approving}
                                    className="w-full rounded-lg border border-slate-300 px-3 py-2"
                                >
                                    <option value="">
                                        {loadingOperators
                                            ? "Loading operators..."
                                            : "Select an active operator"}
                                    </option>

                                    {operators.map((operator) => (
                                        <option
                                            key={operator._id}
                                            value={operator.userId}
                                        >
                                            {operator.fullName} - {operator.email}
                                        </option>
                                    ))}
                                </select>

                                <button
                                    type="button"
                                    onClick={handleReassign}
                                    disabled={
                                        !selectedOperator ||
                                        approving ||
                                        loadingOperators
                                    }
                                    className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    {approving
                                        ? "Reassigning..."
                                        : "Reassign Operator"}
                                </button>
                            </div>
                        )}

                    {/* Approve & Assign Operator */}
                    {request.status === "REQUESTED" && (
                        <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                            <label className="block text-sm font-medium text-slate-700">
                                Select Operator
                            </label>

                            <select
                                value={selectedOperator}
                                onChange={(e) => setSelectedOperator(e.target.value)}
                                disabled={loadingOperators || approving}
                                className="w-full rounded-lg border border-slate-300 px-3 py-2"
                            >
                                <option value="">
                                    {loadingOperators
                                        ? "Loading operators..."
                                        : "Select an active operator"}
                                </option>

                                {operators.map((operator) => (
                                    <option
                                        key={operator._id}
                                        value={operator.userId}
                                    >
                                        {operator.fullName} - {operator.email}
                                    </option>
                                ))}
                            </select>

                            <button
                                type="button"
                                disabled={
                                    !selectedOperator ||
                                    approving ||
                                    loadingOperators
                                }
                                onClick={handleApprove}
                                className="rounded-lg bg-green-600 px-4 py-2 text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {approving
                                    ? "Approving..."
                                    : "Approve & Assign Operator"}
                            </button>
                        </div>
                    )}
                </section>

                {/* Reject Collection Request */}
                {request.status === "REQUESTED" && (
                    <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-6">
                        <div className="mb-4">
                            <h2 className="text-lg font-semibold text-slate-800">
                                Reject Collection Request
                            </h2>

                            <p className="mt-1 text-sm text-slate-500">
                                Provide a reason before rejecting this request.
                            </p>
                        </div>

                        <textarea
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            placeholder="Enter rejection reason..."
                            rows={3}
                            disabled={rejecting}
                            className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-red-500 focus:ring-2 focus:ring-red-100 disabled:opacity-50"
                        />

                        <button
                            type="button"
                            onClick={handleReject}
                            disabled={!rejectionReason.trim() || rejecting}
                            className="mt-3 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {rejecting ? "Rejecting..." : "Reject Request"}
                        </button>
                    </section>
                )}

                {/* Cancel Collection Request */}
                {["REQUESTED", "APPROVED", "SCHEDULED"].includes(
                    request.status
                ) && (
                    <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-6">
                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                            <div className="min-w-0 flex-1">
                                <h2 className="text-lg font-semibold text-slate-800">
                                    Cancel Collection Request
                                </h2>

                                <p className="mt-1 max-w-2xl text-sm leading-5 text-slate-500">
                                    Cancel this request before collection
                                    starts. The customer will be notified.
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowCancelModal(true)}
                                disabled={cancelling}
                                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-red-600 px-5 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-[170px]"
                            >
                                <XCircle size={17} />
                                <span>Cancel Request</span>
                            </button>
                        </div>
                    </section>
                )}

                {/* Payment Information */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-green-50 p-3 text-green-600">
                            <Banknote size={21} />
                        </div>

                        <h2 className="text-lg font-semibold text-slate-800">
                            Payment Information
                        </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <InfoItem
                            icon={<Banknote size={17} />}
                            label="Estimated Fee"
                            value={formatCurrency(request.estimatedFee)}
                        />

                        <InfoItem
                            icon={<Banknote size={17} />}
                            label="Final Fee"
                            value={
                                request.finalFee !== undefined
                                    ? formatCurrency(request.finalFee)
                                    : "Not calculated"
                            }
                        />

                        <InfoItem
                            icon={<Banknote size={17} />}
                            label="Payment Status"
                            value={request.paymentStatus}
                        />
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-5">
                        <button
                            type="button"
                            onClick={() => {
                                if (!request.paymentId) {
                                    toast.error("No payment record found for this request.");
                                    return;
                                }

                                router.push(`/admin/payments/${request.paymentId}`);
                            }}
                            disabled={!request.paymentId}
                            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:w-auto"
                        >
                            <ExternalLink size={17} />
                            View Payment Details
                        </button>
                    </div>
                </section>

                {/* Collection Details */}
                <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-5 flex items-center gap-3">
                        <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                            <FileText size={21} />
                        </div>

                        <h2 className="text-lg font-semibold text-slate-800">
                            Collection Details
                        </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <InfoItem
                            icon={<CalendarDays size={17} />}
                            label="Collection Date"
                            value={formatDate(request.collectionDate)}
                        />

                        <InfoItem
                            icon={<FileText size={17} />}
                            label="Request Created"
                            value={formatDate(request.createdAt)}
                        />
                    </div>

                    {request.collectionNotes && (
                        <div className="mt-5 rounded-xl bg-slate-50 p-4">
                            <p className="mb-2 text-xs font-semibold uppercase text-slate-400">
                                Collection Notes
                            </p>

                            <p className="text-sm text-slate-700">
                                {request.collectionNotes}
                            </p>
                        </div>
                    )}

                    {request.collectionProof && (
                        <div className="mt-5">
                            <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-700">
                                <ImageIcon size={17} />
                                Collection Proof
                            </p>

                            <a
                                href={request.collectionProof}
                                target="_blank"
                                rel="noreferrer"
                            >
                                <img
                                    src={request.collectionProof}
                                    alt="Collection Proof"
                                    className="h-48 w-full max-w-sm rounded-xl border border-slate-200 object-cover"
                                />
                            </a>
                        </div>
                    )}

                    {request.rejectionReason && (
                        <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4">
                            <p className="mb-2 text-xs font-semibold uppercase text-red-500">
                                Rejection Reason
                            </p>

                            <p className="text-sm text-red-700">
                                {request.rejectionReason}
                            </p>
                        </div>
                    )}
                </section>

                {/* Delete Collection Request */}
                <section className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm sm:p-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                        <div className="min-w-0 flex-1">
                            <h2 className="text-lg font-semibold text-slate-800">
                                Delete Collection Request
                            </h2>

                            <p className="mt-1 max-w-2xl text-sm leading-5 text-slate-500">
                                Permanently remove this request. Requests with existing
                                collection or payment records cannot be deleted.
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => setShowDeleteModal(true)}
                            disabled={deleting}
                            className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50 sm:min-w-[170px]"
                        >
                            <Trash2 size={17} />
                            <span>Delete Request</span>
                        </button>

                    </div>
                </section>

                {/* Cancel Confirmation Modal */}
                {showCancelModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
                        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                            <div className="mb-5 flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                                    <XCircle size={23} />
                                </div>

                                <div>
                                    <h2 className="text-lg font-semibold text-slate-800">
                                        Cancel Collection Request?
                                    </h2>
                                    <p className="text-sm text-slate-500">
                                        The customer will be notified.
                                    </p>
                                </div>
                            </div>

                            <p className="mb-6 text-sm leading-6 text-slate-600">
                                Are you sure you want to cancel this
                                collection request? This action cannot be
                                undone.
                            </p>

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowCancelModal(false)}
                                    disabled={cancelling}
                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                                >
                                    Keep Request
                                </button>

                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    disabled={cancelling}
                                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <XCircle size={16} />
                                    {cancelling ? "Cancelling..." : "Yes, Cancel"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Delete Confirmation Modal */}
                {showDeleteModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
                        <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                            <div className="mb-5 flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                                    <Trash2 size={23} />
                                </div>

                                <div>
                                    <h2 className="text-lg font-semibold text-slate-800">
                                        Delete Collection Request?
                                    </h2>
                                    <p className="text-sm text-slate-500">
                                        This action cannot be undone.
                                    </p>
                                </div>
                            </div>

                            <p className="mb-6 text-sm leading-6 text-slate-600">
                                Are you sure you want to permanently delete this
                                collection request? Any existing collection or
                                payment records will prevent deletion.
                            </p>

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowDeleteModal(false)}
                                    disabled={deleting}
                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={handleDelete}
                                    disabled={deleting}
                                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <Trash2 size={16} />
                                    {deleting ? "Deleting..." : "Yes, Delete"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </main>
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
        <div className="flex items-start gap-3">
            <div className="mt-0.5 text-slate-400">
                {icon}
            </div>

            <div className="min-w-0">
                <p className="text-xs text-slate-400">{label}</p>
                <p className="mt-1 break-words text-sm font-medium text-slate-700">
                    {value}
                </p>
            </div>
        </div>
    );
}

function WeightItem({
    label,
    value,
}: {
    label: string;
    value?: number;
}) {
    return (
        <div className="rounded-lg bg-slate-50 p-3">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="mt-1 text-sm font-semibold text-slate-700">
                {value !== undefined ? `${value} kg` : "—"}
            </p>
        </div>
    );
}