"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import {
    ArrowLeft,
    CalendarDays,
    MapPin,
    UserRound,
    Package,
    Clock,
    Loader2,
    AlertCircle,
    CheckCircle2,
    Save,
    Scale,
    Upload,
    Image as ImageIcon,
    X,
} from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";

interface WasteItem {
    category: string;
    categoryName: string;
    estimatedWeight: number;
    actualWeight?: number;
    pricePerKg: number;
    description?: string;
}

interface Customer {
    name?: string;
    email?: string;
    phoneNumber?: string;
}

interface WasteRequest {
    _id: string;
    requestNumber: string;
    customer?: Customer | string;
    pickupAddress: string;
    city?: string;
    preferredPickupDate: string;
    preferredTimeSlot: string;
    scheduledPickupDate?: string;
    scheduledTimeSlot?: string;
    additionalInstructions?: string;
    items: WasteItem[];
    status: string;
    estimatedFee: number;
    finalFee?: number;
}

interface ApiResponse {
    success: boolean;
    message: string;
    data: WasteRequest[];
}

export default function OperatorRequestDetailsPage() {
    const params = useParams();
    const id = params.id as string;

    const [request, setRequest] = useState<WasteRequest | null>(null);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [scheduledDate, setScheduledDate] = useState("");
    const [scheduledTime, setScheduledTime] = useState("MORNING");

    const [actualWeights, setActualWeights] = useState<number[]>([]);
    const [collectionNotes, setCollectionNotes] = useState("");
    const [collectionDate, setCollectionDate] = useState(
        new Date().toISOString().split("T")[0]
    );
    const [collectionProof, setCollectionProof] = useState<File | null>(null);
    const [proofPreview, setProofPreview] = useState<string | null>(null);

    useEffect(() => {
        async function fetchRequest() {
            try {
                const response = await apiRequest<ApiResponse>(
                    "/api/operators/my-requests"
                );

                const selectedRequest = response.data.find(
                    (item) => item._id === id
                );

                if (!selectedRequest) {
                    throw new Error("Assigned request not found.");
                }

                setRequest(selectedRequest);

                setScheduledDate(
                    selectedRequest.scheduledPickupDate
                        ? selectedRequest.scheduledPickupDate.split("T")[0]
                        : ""
                );

                setScheduledTime(
                    selectedRequest.scheduledTimeSlot || "MORNING"
                );

                setActualWeights(
                    selectedRequest.items.map(
                        (item) => item.actualWeight ?? 0
                    )
                );
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to load request."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchRequest();
    }, [id]);

    async function handleSchedule() {
        if (!scheduledDate) {
            toast.error("Please select a pickup date.");
            return;
        }

        if (new Date(scheduledDate) < new Date(new Date().toDateString())) {
            toast.error("Pickup date cannot be in the past.");
            return;
        }

        try {
            setSubmitting(true);

            await apiRequest(
                `/api/operators/my-requests/${id}/schedule`,
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        scheduledPickupDate: scheduledDate,
                        scheduledTimeSlot: scheduledTime,
                    }),
                }
            );

            toast.success("Pickup schedule saved successfully.");

            setRequest((previous) =>
                previous
                    ? {
                        ...previous,
                        scheduledPickupDate: scheduledDate,
                        scheduledTimeSlot: scheduledTime,
                        status: "SCHEDULED",
                    }
                    : previous
            );
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to save pickup schedule."
            );
        } finally {
            setSubmitting(false);
        }
    }

    function handleProofChange(event: React.ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {
            toast.error("Please select a valid image file.");
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size must be less than 5MB.");
            return;
        }

        setCollectionProof(file);

        const previewUrl = URL.createObjectURL(file);
        setProofPreview(previewUrl);
    }

    async function handleCollection() {
        if (!request) return;

        if (
            actualWeights.some(
                (weight) => !Number.isFinite(weight) || weight <= 0
            )
        ) {
            toast.error("Enter a valid actual weight for every category.");
            return;
        }

        try {
            setSubmitting(true);

            let collectionProofUrl: string | undefined;

            // Upload collection proof image
            if (collectionProof) {
                const formData = new FormData();
                formData.append("image", collectionProof);

                const uploadResponse = await apiRequest<{
                    success: boolean;
                    data: {
                        collectionProof: string;
                    };
                }>(
                    `/api/operators/my-requests/${id}/collection-proof`,
                    {
                        method: "POST",
                        body: formData,
                    }
                );

                collectionProofUrl =
                    uploadResponse.data.collectionProof;
            }

            // Record waste collection
            await apiRequest(
                `/api/operators/my-requests/${id}/collect`,
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        items: request.items.map((item, index) => ({
                            category: item.category,
                            actualWeight: actualWeights[index],
                        })),
                        collectionNotes,
                        collectionDate,
                        ...(collectionProofUrl && {
                            collectionProof: collectionProofUrl,
                        }),
                    }),
                }
            );

            toast.success("Waste collection recorded successfully.");

            const response = await apiRequest<ApiResponse>(
                "/api/operators/my-requests"
            );

            const updatedRequest = response.data.find(
                (item) => item._id === id
            );

            if (updatedRequest) {
                setRequest(updatedRequest);
                setActualWeights(
                    updatedRequest.items.map(
                        (item) => item.actualWeight ?? 0
                    )
                );

                setCollectionProof(null);
                setProofPreview(null);
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to record collection."
            );
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </div>
        );
    }

    if (!request) {
        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
                <AlertCircle className="mx-auto mb-3 h-9 w-9 text-red-500" />
                <h2 className="font-semibold text-red-700">
                    Request not found
                </h2>
                <Link
                    href="/operator/requests"
                    className="mt-4 inline-block text-sm font-medium text-green-700"
                >
                    Back to Requests
                </Link>
            </div>
        );
    }

    const customer =
        typeof request.customer === "object"
            ? request.customer
            : undefined;

    const canSchedule = request.status === "APPROVED";
    const canCollect = request.status === "SCHEDULED";

    const isCollectionRecorded = [
        "COLLECTED",
        "AWAITING_PAYMENT",
        "PAID",
        "COMPLETED",
    ].includes(request.status);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <Link
                    href="/operator/requests"
                    className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-green-700"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Assigned Requests
                </Link>

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-sm font-medium text-green-600">
                            Collection Management
                        </p>
                        <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                            {request.requestNumber}
                        </h1>
                    </div>

                    <span className="rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                        {request.status.replaceAll("_", " ")}
                    </span>
                </div>
            </div>

            {/* Customer Information */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-5 flex items-center gap-2 font-semibold text-gray-900">
                    <UserRound className="h-5 w-5 text-green-600" />
                    Customer Information
                </h2>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    <InfoField
                        label="Customer Name"
                        value={customer?.name || "Not available"}
                    />

                    <InfoField
                        label="Email Address"
                        value={customer?.email || "Not available"}
                    />

                    <InfoField
                        label="Phone Number"
                        value={customer?.phoneNumber || "Not available"}
                    />
                </div>
            </section>

            {/* Pickup Information */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-5 flex items-center gap-2 font-semibold text-gray-900">
                    <MapPin className="h-5 w-5 text-green-600" />
                    Pickup Information
                </h2>

                <div className="grid gap-5 sm:grid-cols-2">
                    <InfoField
                        label="Pickup Address"
                        value={`${request.pickupAddress}${request.city ? `, ${request.city}` : ""}`}
                    />

                    <InfoField
                        label="Preferred Pickup Date"
                        value={formatDate(request.preferredPickupDate)}
                    />

                    <InfoField
                        label="Preferred Time Slot"
                        value={request.preferredTimeSlot || "Not specified"}
                    />

                    <InfoField
                        label="Customer Instructions"
                        value={
                            request.additionalInstructions ||
                            "No additional instructions"
                        }
                    />
                </div>
            </section>

            {/* Waste Categories */}
            <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <h2 className="mb-5 flex items-center gap-2 font-semibold text-gray-900">
                    <Package className="h-5 w-5 text-green-600" />
                    Waste Categories
                </h2>

                <div className="space-y-3">
                    {request.items.map((item, index) => (
                        <div
                            key={index}
                            className="rounded-xl border border-gray-200 p-4"
                        >
                            <div className="flex flex-wrap justify-between gap-3">
                                <div>
                                    <h3 className="font-semibold text-gray-900">
                                        {item.categoryName}
                                    </h3>
                                    {item.description && (
                                        <p className="mt-1 text-sm text-gray-500">
                                            {item.description}
                                        </p>
                                    )}
                                </div>

                                <div className="text-sm text-gray-600">
                                    Estimated:{" "}
                                    <strong>
                                        {item.estimatedWeight} kg
                                    </strong>
                                </div>
                            </div>

                            {isCollectionRecorded && (
                                <p className="mt-3 text-sm text-green-700">
                                    Actual Weight:{" "}
                                    <strong>
                                        {item.actualWeight ?? 0} kg
                                    </strong>
                                </p>
                            )}
                        </div>
                    ))}
                </div>
            </section>

            {/* Pickup Scheduling */}
            {canSchedule && (
                <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="mb-5 flex items-center gap-2 font-semibold text-gray-900">
                        <CalendarDays className="h-5 w-5 text-green-600" />
                        Confirm Pickup Schedule
                    </h2>

                    <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Confirmed Pickup Date
                            </label>
                            <input
                                type="date"
                                value={scheduledDate}
                                min={new Date().toISOString().split("T")[0]}
                                onChange={(event) =>
                                    setScheduledDate(event.target.value)
                                }
                                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Confirmed Time Slot
                            </label>
                            <select
                                value={scheduledTime}
                                onChange={(event) =>
                                    setScheduledTime(event.target.value)
                                }
                                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500"
                            >
                                <option value="MORNING">Morning</option>
                                <option value="AFTERNOON">Afternoon</option>
                                <option value="EVENING">Evening</option>
                            </select>
                        </div>
                    </div>

                    <button
                        onClick={handleSchedule}
                        disabled={submitting}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                        {submitting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <Save className="h-4 w-4" />
                        )}
                        Save Pickup Schedule
                    </button>
                </section>
            )}

            {/* Scheduled Information */}
            {request.status === "SCHEDULED" && (
                <section className="rounded-2xl border border-indigo-200 bg-indigo-50 p-5">
                    <h2 className="flex items-center gap-2 font-semibold text-indigo-900">
                        <CalendarDays className="h-5 w-5" />
                        Confirmed Pickup Schedule
                    </h2>

                    <p className="mt-3 text-sm text-indigo-800">
                        Date: {formatDate(request.scheduledPickupDate || "")}
                    </p>

                    <p className="mt-1 text-sm text-indigo-800">
                        Time: {request.scheduledTimeSlot || "Not specified"}
                    </p>
                </section>
            )}

            {/* Record Collection */}
            {canCollect && (
                <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="mb-5 flex items-center gap-2 font-semibold text-gray-900">
                        <Scale className="h-5 w-5 text-green-600" />
                        Record Waste Collection
                    </h2>

                    <div className="space-y-4">
                        {request.items.map((item, index) => (
                            <div
                                key={index}
                                className="rounded-xl border border-gray-200 p-4"
                            >
                                <label className="mb-2 block text-sm font-semibold text-gray-800">
                                    {item.categoryName}
                                </label>

                                <p className="mb-3 text-xs text-gray-500">
                                    Estimated: {item.estimatedWeight} kg
                                </p>

                                <input
                                    type="number"
                                    min="0.01"
                                    step="0.01"
                                    value={actualWeights[index] || ""}
                                    onChange={(event) => {
                                        const updated = [...actualWeights];
                                        updated[index] = Number(
                                            event.target.value
                                        );
                                        setActualWeights(updated);
                                    }}
                                    placeholder="Enter actual weight in KG"
                                    className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Collection Date
                            </label>
                            <input
                                type="date"
                                value={collectionDate}
                                onChange={(event) =>
                                    setCollectionDate(event.target.value)
                                }
                                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                Collection Notes (Optional)
                            </label>
                            <textarea
                                rows={2}
                                value={collectionNotes}
                                onChange={(event) =>
                                    setCollectionNotes(event.target.value)
                                }
                                placeholder="Add collection notes..."
                                className="w-full resize-none rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500"
                            />
                        </div>
                    </div>

                    {/* Collection Proof Image */}
                    <div className="mt-5">
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Collection Proof Image (Optional)
                        </label>

                        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 transition hover:border-green-500 hover:bg-green-50">
                            <Upload className="mb-2 h-7 w-7 text-gray-400" />

                            <span className="text-sm font-medium text-gray-700">
                                Click to upload collection proof
                            </span>

                            <span className="mt-1 text-xs text-gray-500">
                                PNG, JPG or WEBP (Maximum 5MB)
                            </span>

                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={handleProofChange}
                                className="hidden"
                            />
                        </label>

                        {proofPreview && (
                            <div className="relative mt-4 w-fit">
                                <img
                                    src={proofPreview}
                                    alt="Collection proof preview"
                                    className="h-40 w-40 rounded-xl border border-gray-200 object-cover"
                                />

                                <button
                                    type="button"
                                    onClick={() => {
                                        setCollectionProof(null);
                                        setProofPreview(null);
                                    }}
                                    className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1.5 text-white hover:bg-red-600"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleCollection}
                        disabled={submitting}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                    >
                        {submitting ? (
                            <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                            <CheckCircle2 className="h-4 w-4" />
                        )}
                        Save Collection Record
                    </button>
                </section>
            )}

            {/* Collection Completed */}
            {isCollectionRecorded && (
                <section className="rounded-2xl border border-green-200 bg-green-50 p-5">
                    <h2 className="flex items-center gap-2 font-semibold text-green-800">
                        <CheckCircle2 className="h-5 w-5" />
                        Collection Recorded
                    </h2>

                    <p className="mt-2 text-sm text-green-700">
                        The actual waste quantities have been recorded.
                    </p>

                    <div className="mt-4 border-t border-green-200 pt-4">
                        <p className="text-sm text-green-700">
                            Final Collection Fee
                        </p>
                        <p className="mt-1 text-2xl font-bold text-green-800">
                            ৳{(request.finalFee ?? 0).toLocaleString("en-BD")}
                        </p>
                    </div>
                </section>
            )}
        </div>
    );
}

function InfoField({
    label,
    value,
}: {
    label: string;
    value: string;
}) {
    return (
        <div>
            <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                {label}
            </p>
            <p className="mt-1 break-words text-sm font-medium text-gray-800">
                {value}
            </p>
        </div>
    );
}

function formatDate(date: string) {
    if (!date) return "Not specified";

    return new Date(date).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}