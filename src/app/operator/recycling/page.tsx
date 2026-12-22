"use client";

import { useEffect, useState } from "react";
import {
    Recycle,
    Scale,
    Loader2,
    AlertCircle,
    CheckCircle2,
    Save,
    PackageCheck,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";

interface WasteItem {
    category: string;
    categoryName: string;
    actualWeight?: number;
    recyclableWeight?: number;
    nonRecyclableWeight?: number;
    processingNotes?: string;
    recyclingCenter?: string;
    processingStatus?: "PENDING" | "PROCESSED";
}

interface WasteRequest {
    _id: string;
    requestNumber: string;
    status: string;
    paymentStatus: string;
    items: WasteItem[];
}

interface RecyclingCenter {
    _id: string;
    name: string;
    address: string;
}

interface RecyclingCenterResponse {
    success: boolean;
    data: RecyclingCenter[];
}

interface ApiResponse {
    success: boolean;
    message: string;
    data: WasteRequest[];
}

interface RecyclingItemForm {
    category: string;
    recyclableWeight: string;
    nonRecyclableWeight: string;
    processingNotes: string;
    recyclingCenter: string;
}

export default function OperatorRecyclingPage() {
    const [requests, setRequests] = useState<WasteRequest[]>([]);
    const [forms, setForms] = useState<
        Record<string, RecyclingItemForm[]>
    >({});
    const [loading, setLoading] = useState(true);
    const [savingId, setSavingId] = useState<string | null>(null);
    const [error, setError] = useState("");
    const [centers, setCenters] = useState<RecyclingCenter[]>([]);

    async function fetchRequests() {
        try {

            const centerResponse =
                await apiRequest<RecyclingCenterResponse>(
                    "/api/recycling/centers"
                );

            setCenters(centerResponse.data || []);

            setLoading(true);
            setError("");

            const response = await apiRequest<ApiResponse>(
                "/api/operators/my-requests"
            );

            const paidRequests = (response.data || []).filter(
                (request) =>
                    request.status === "PAID" &&
                    request.paymentStatus === "PAID"
            );

            setRequests(paidRequests);

            const initialForms: Record<string, RecyclingItemForm[]> = {};

            paidRequests.forEach((request) => {
                initialForms[request._id] = request.items.map((item) => ({
                    category: item.category,
                    recyclableWeight:
                        item.recyclableWeight !== undefined
                            ? String(item.recyclableWeight)
                            : "",
                    nonRecyclableWeight:
                        item.nonRecyclableWeight !== undefined
                            ? String(item.nonRecyclableWeight)
                            : "",
                    processingNotes: item.processingNotes || "",
                    recyclingCenter: item.recyclingCenter || "",
                }));
            });

            setForms(initialForms);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load recycling requests."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchRequests();
    }, []);

    function updateForm(
        requestId: string,
        itemIndex: number,
        field: keyof RecyclingItemForm,
        value: string
    ) {
        setForms((previous) => ({
            ...previous,
            [requestId]: previous[requestId].map((item, index) =>
                index === itemIndex
                    ? { ...item, [field]: value }
                    : item
            ),
        }));
    }

    async function handleSubmit(request: WasteRequest) {
        const requestForms = forms[request._id];

        if (!requestForms) return;

        for (let index = 0; index < request.items.length; index++) {
            const actualWeight = request.items[index].actualWeight ?? 0;

            const recyclable = Number(
                requestForms[index].recyclableWeight
            );

            const nonRecyclable = Number(
                requestForms[index].nonRecyclableWeight
            );

            if (
                requestForms[index].recyclableWeight === "" ||
                requestForms[index].nonRecyclableWeight === "" ||
                !Number.isFinite(recyclable) ||
                !Number.isFinite(nonRecyclable) ||
                recyclable < 0 ||
                nonRecyclable < 0
            ) {
                toast.error(
                    `Enter valid recycling weights for ${request.items[index].categoryName}.`
                );
                return;
            }

            if (
                Math.abs(recyclable + nonRecyclable - actualWeight) >
                0.000001
            ) {
                toast.error(
                    `${request.items[index].categoryName}: Recyclable and non-recyclable weight must equal actual weight (${actualWeight} kg).`
                );
                return;
            }
        }

        try {
            setSavingId(request._id);

            await apiRequest(`/api/recycling/${request._id}`, {
                method: "PATCH",
                body: JSON.stringify({
                    items: requestForms.map((item) => ({
                        category: item.category,
                        recyclableWeight: Number(item.recyclableWeight),
                        nonRecyclableWeight: Number(
                            item.nonRecyclableWeight
                        ),
                        processingNotes: item.processingNotes,
                        recyclingCenter: item.recyclingCenter || undefined,
                    })),
                }),
            });

            toast.success("Recycling information saved successfully.");

            await fetchRequests();
        } catch (err) {
            toast.error(
                err instanceof Error
                    ? err.message
                    : "Failed to save recycling information."
            );
        } finally {
            setSavingId(null);
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6">
                <div className="flex items-center gap-3 text-red-700">
                    <AlertCircle className="h-5 w-5" />
                    <p>{error}</p>
                </div>

                <button
                    onClick={fetchRequests}
                    className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                    Try Again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <p className="text-sm font-medium text-green-600">
                    Operator Workspace
                </p>

                <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                    Waste Sorting & Recycling
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Record recyclable and non-recyclable quantities for your paid collection requests.
                </p>
            </div>

            {/* Information */}
            <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                <Recycle className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />

                <div>
                    <h2 className="text-sm font-semibold text-green-800">
                        Recycling Weight Validation
                    </h2>
                    <p className="mt-1 text-sm text-green-700">
                        Recyclable Weight + Non-recyclable Weight must equal Actual Collected Weight.
                    </p>
                </div>
            </div>

            {/* Request Count */}
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-green-50 p-3 text-green-600">
                        <PackageCheck className="h-6 w-6" />
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">
                            Paid Requests Awaiting Processing
                        </p>

                        <h2 className="text-2xl font-bold text-gray-900">
                            {requests.length}
                        </h2>
                    </div>
                </div>
            </div>

            {/* Empty State */}
            {requests.length === 0 && (
                <div className="rounded-2xl border border-gray-200 bg-white px-5 py-16 text-center shadow-sm">
                    <Recycle className="mx-auto mb-4 h-12 w-12 text-gray-300" />

                    <h2 className="text-lg font-semibold text-gray-800">
                        No Requests Available
                    </h2>

                    <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
                        There are currently no paid collection requests assigned to you that require recycling processing.
                    </p>
                </div>
            )}

            {/* Recycling Requests */}
            <div className="space-y-6">
                {requests.map((request) => (
                    <section
                        key={request._id}
                        className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
                    >
                        {/* Request Header */}
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 bg-gray-50 px-5 py-4">
                            <div>
                                <p className="text-xs text-gray-500">
                                    Collection Request
                                </p>

                                <h2 className="mt-1 font-bold text-gray-900">
                                    {request.requestNumber}
                                </h2>
                            </div>

                            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-3 py-1.5 text-xs font-semibold text-green-700">
                                <CheckCircle2 className="h-4 w-4" />
                                Payment Verified
                            </span>
                        </div>

                        {/* Category Forms */}
                        <div className="space-y-5 p-5">
                            {request.items.map((item, index) => {
                                const form = forms[request._id]?.[index];

                                if (!form) return null;

                                const recyclable = Number(
                                    form.recyclableWeight
                                );

                                const nonRecyclable = Number(
                                    form.nonRecyclableWeight
                                );

                                const actualWeight =
                                    item.actualWeight ?? 0;

                                const isValid =
                                    form.recyclableWeight !== "" &&
                                    form.nonRecyclableWeight !== "" &&
                                    recyclable >= 0 &&
                                    nonRecyclable >= 0 &&
                                    Math.abs(
                                        recyclable +
                                        nonRecyclable -
                                        actualWeight
                                    ) < 0.000001;

                                return (
                                    <div
                                        key={item.category}
                                        className="rounded-xl border border-gray-200 p-4"
                                    >
                                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                            <h3 className="font-semibold text-gray-900">
                                                {item.categoryName}
                                            </h3>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${item.processingStatus ===
                                                    "PROCESSED"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-amber-50 text-amber-700"
                                                    }`}
                                            >
                                                {item.processingStatus ||
                                                    "PENDING"}
                                            </span>
                                        </div>

                                        <div className="mb-5 rounded-xl bg-gray-50 p-4">
                                            <div className="flex items-center justify-between">
                                                <span className="flex items-center gap-2 text-sm text-gray-600">
                                                    <Scale className="h-4 w-4 text-green-600" />
                                                    Actual Collected Weight
                                                </span>

                                                <strong className="text-lg text-gray-900">
                                                    {actualWeight} kg
                                                </strong>
                                            </div>
                                        </div>

                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                                    Recyclable Weight (KG)
                                                </label>

                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    disabled={
                                                        item.processingStatus ===
                                                        "PROCESSED"
                                                    }
                                                    value={
                                                        form.recyclableWeight
                                                    }
                                                    onChange={(event) =>
                                                        updateForm(
                                                            request._id,
                                                            index,
                                                            "recyclableWeight",
                                                            event.target.value
                                                        )
                                                    }
                                                    placeholder="Enter recyclable weight"
                                                    className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500 disabled:bg-gray-100"
                                                />
                                            </div>

                                            <div>
                                                <label className="mb-2 block text-sm font-medium text-gray-700">
                                                    Non-recyclable Weight (KG)
                                                </label>

                                                <input
                                                    type="number"
                                                    min="0"
                                                    step="0.01"
                                                    disabled={
                                                        item.processingStatus ===
                                                        "PROCESSED"
                                                    }
                                                    value={
                                                        form.nonRecyclableWeight
                                                    }
                                                    onChange={(event) =>
                                                        updateForm(
                                                            request._id,
                                                            index,
                                                            "nonRecyclableWeight",
                                                            event.target.value
                                                        )
                                                    }
                                                    placeholder="Enter non-recyclable weight"
                                                    className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500 disabled:bg-gray-100"
                                                />
                                            </div>
                                        </div>

                                        <div className="mt-4">
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                Recycling Center (Optional)
                                            </label>

                                            <select
                                                disabled={item.processingStatus === "PROCESSED"}
                                                value={form.recyclingCenter}
                                                onChange={(event) =>
                                                    updateForm(
                                                        request._id,
                                                        index,
                                                        "recyclingCenter",
                                                        event.target.value
                                                    )
                                                }
                                                className="w-full rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500 disabled:bg-gray-100"
                                            >
                                                <option value="">
                                                    Select a recycling center (optional)
                                                </option>

                                                {centers.map((center) => (
                                                    <option key={center._id} value={center._id}>
                                                        {center.name} — {center.address}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="mt-4">
                                            <label className="mb-2 block text-sm font-medium text-gray-700">
                                                Processing Notes (Optional)
                                            </label>

                                            <textarea
                                                rows={2}
                                                disabled={
                                                    item.processingStatus ===
                                                    "PROCESSED"
                                                }
                                                value={form.processingNotes}
                                                onChange={(event) =>
                                                    updateForm(
                                                        request._id,
                                                        index,
                                                        "processingNotes",
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Add recycling and processing notes..."
                                                className="w-full resize-none rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-green-500 disabled:bg-gray-100"
                                            />
                                        </div>

                                        {form.recyclableWeight !== "" &&
                                            form.nonRecyclableWeight !==
                                            "" && (
                                                <div
                                                    className={`mt-4 rounded-lg p-3 text-sm ${isValid
                                                        ? "bg-green-50 text-green-700"
                                                        : "bg-red-50 text-red-700"
                                                        }`}
                                                >
                                                    {isValid
                                                        ? "Weight validation passed."
                                                        : `Total weight must equal ${actualWeight} kg.`}
                                                </div>
                                            )}
                                    </div>
                                );
                            })}

                            {/* Save Button */}
                            {request.items.some(
                                (item) =>
                                    item.processingStatus !== "PROCESSED"
                            ) && (
                                    <div className="flex justify-end">
                                        <button
                                            onClick={() =>
                                                handleSubmit(request)
                                            }
                                            disabled={
                                                savingId === request._id
                                            }
                                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
                                        >
                                            {savingId === request._id ? (
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                            ) : (
                                                <Save className="h-4 w-4" />
                                            )}

                                            Save Recycling Information
                                        </button>
                                    </div>
                                )}

                            {request.items.every(
                                (item) =>
                                    item.processingStatus === "PROCESSED"
                            ) && (
                                    <div className="flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm font-medium text-green-700">
                                        <CheckCircle2 className="h-5 w-5" />
                                        All waste categories have been processed.
                                    </div>
                                )}
                        </div>
                    </section>
                ))}
            </div>
        </div>
    );
}
