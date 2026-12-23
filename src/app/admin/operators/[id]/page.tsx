"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { apiRequest } from "@/lib/api";
import {
    ArrowLeft,
    UserRound,
    Mail,
    Phone,
    CalendarDays,
    ClipboardList,
    CheckCircle2,
    Weight,
    Recycle,
    Banknote,
    Loader2,
    Search,
    ChevronLeft,
    ChevronRight,
    Eye,
} from "lucide-react";

// Types
interface Operator {
    _id: string;
    userId: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;
    createdAt: string;
}

interface WasteItem {
    categoryName: string;
    estimatedWeight: number;
    actualWeight?: number;
}

interface AssignedRequest {
    _id: string;
    requestNumber: string;
    customer: string;
    customerDetails?: {
        name: string;
        email: string;
    };
    city: string;
    pickupAddress: string;
    status: string;
    paymentStatus: string;
    estimatedFee: number;
    finalFee?: number;
    items: WasteItem[];
    createdAt: string;
    preferredPickupDate: string;
}

interface Statistics {
    totalAssignedRequests: number;
    completedRequests: number;
    totalWasteCollected: number;
    totalRecycledWaste: number;
    totalRevenue: number;
}

interface ApiResponse {
    success: boolean;
    message: string;
    data: {
        operator: Operator;
        assignedRequests: AssignedRequest[];
        statistics: Statistics;
    };
}

const initialStatistics: Statistics = {
    totalAssignedRequests: 0,
    completedRequests: 0,
    totalWasteCollected: 0,
    totalRecycledWaste: 0,
    totalRevenue: 0,
};

export default function OperatorDetailsPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const id = params.id;

    const [operator, setOperator] = useState<Operator | null>(null);
    const [requests, setRequests] = useState<AssignedRequest[]>([]);
    const [statistics, setStatistics] =
        useState<Statistics>(initialStatistics);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Search and Filter
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);

    const limit = 10;

    // Fetch Operator Details
    useEffect(() => {
        const fetchOperatorDetails = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await apiRequest<ApiResponse>(
                    `/api/operators/${id}`
                );

                setOperator(response.data.operator);
                setRequests(response.data.assignedRequests);
                setStatistics({
                    ...initialStatistics,
                    ...response.data.statistics,
                });
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load operator details."
                );
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchOperatorDetails();
        }
    }, [id]);

    // Filter Requests
    const filteredRequests = requests.filter((request) => {
        const searchTerm = search.toLowerCase();

        const matchesSearch =
            request.requestNumber.toLowerCase().includes(searchTerm) ||
            request.customer.toLowerCase().includes(searchTerm) ||
            request.city.toLowerCase().includes(searchTerm);

        const matchesStatus =
            status === "all" || request.status === status;

        return matchesSearch && matchesStatus;
    });

    // Pagination
    const totalPages = Math.ceil(filteredRequests.length / limit);

    const paginatedRequests = filteredRequests.slice(
        (currentPage - 1) * limit,
        currentPage * limit
    );

    // Format Date
    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // Format Currency
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-BD", {
            style: "currency",
            currency: "BDT",
            maximumFractionDigits: 0,
        }).format(amount || 0);
    };

    // Status Colors
    const getStatusStyle = (value: string) => {
        const styles: Record<string, string> = {
            REQUESTED: "bg-amber-50 text-amber-700",
            APPROVED: "bg-blue-50 text-blue-700",
            SCHEDULED: "bg-indigo-50 text-indigo-700",
            COLLECTED: "bg-purple-50 text-purple-700",
            AWAITING_PAYMENT: "bg-orange-50 text-orange-700",
            PAID: "bg-emerald-50 text-emerald-700",
            COMPLETED: "bg-green-50 text-green-700",
            REJECTED: "bg-red-50 text-red-700",
            CANCELLED: "bg-slate-100 text-slate-600",
        };

        return styles[value] || "bg-slate-100 text-slate-600";
    };

    // Loading
    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2
                    size={36}
                    className="animate-spin text-emerald-600"
                />
            </div>
        );
    }

    // Error
    if (error || !operator) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4">
                <p className="text-red-600">
                    {error || "Operator not found."}
                </p>

                <button
                    onClick={() => router.back()}
                    className="rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                    Go Back
                </button>
            </div>
        );
    }

    const summaryCards = [
        {
            title: "Total Assigned Requests",
            value: statistics.totalAssignedRequests,
            icon: ClipboardList,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "Completed Requests",
            value: statistics.completedRequests,
            icon: CheckCircle2,
            color: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Total Waste Collected",
            value: `${statistics.totalWasteCollected.toFixed(2)} kg`,
            icon: Weight,
            color: "bg-purple-50 text-purple-600",
        },
        {
            title: "Recycled Waste",
            value: `${statistics.totalRecycledWaste.toFixed(2)} kg`,
            icon: Recycle,
            color: "bg-green-50 text-green-600",
        },
        {
            title: "Total Revenue",
            value: formatCurrency(statistics.totalRevenue),
            icon: Banknote,
            color: "bg-amber-50 text-amber-600",
        },
    ];

    return (
        <div className="mx-auto max-w-7xl space-y-6">

            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <button
                        onClick={() => router.back()}
                        className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-emerald-600"
                    >
                        <ArrowLeft size={17} />
                        Back to Operators
                    </button>

                    <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                        Operator Details
                    </h1>

                    <p className="mt-1 text-sm text-slate-500">
                        View operator profile, collection activities and statistics.
                    </p>
                </div>
            </div>

            {/* Operator Profile */}
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                            <UserRound size={32} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-slate-900">
                                {operator.fullName}
                            </h2>

                            <span
                                className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${operator.isActive
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "bg-red-50 text-red-600"
                                    }`}
                            >
                                {operator.isActive ? "Active" : "Inactive"}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col gap-3 text-sm text-slate-600 sm:items-end">
                        <p className="flex items-center gap-2">
                            <Mail size={16} className="text-slate-400" />
                            {operator.email}
                        </p>

                        <p className="flex items-center gap-2">
                            <Phone size={16} className="text-slate-400" />
                            {operator.phoneNumber}
                        </p>

                        <p className="flex items-center gap-2">
                            <CalendarDays size={16} className="text-slate-400" />
                            Joined {formatDate(operator.createdAt)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Statistics */}
            <div>
                <h2 className="mb-4 text-lg font-bold text-slate-900">
                    Collection Statistics
                </h2>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                    {summaryCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                            >
                                <div className="flex items-center justify-between">
                                    <p className="text-sm text-slate-500">
                                        {card.title}
                                    </p>

                                    <div className={`rounded-lg p-2 ${card.color}`}>
                                        <Icon size={19} />
                                    </div>
                                </div>

                                <h3 className="mt-4 text-2xl font-bold text-slate-900">
                                    {card.value}
                                </h3>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Assigned Requests */}
            <div className="space-y-4">

                <div>
                    <h2 className="text-lg font-bold text-slate-900">
                        Assigned Collection Requests
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                        All collection requests assigned to this operator.
                    </p>
                </div>

                {/* Search and Filter */}
                <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
                    <div className="relative flex-1">
                        <Search
                            size={18}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="text"
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setCurrentPage(1);
                            }}
                            placeholder="Search request number, customer or city..."
                            className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-500"
                        />
                    </div>

                    <select
                        value={status}
                        onChange={(e) => {
                            setStatus(e.target.value);
                            setCurrentPage(1);
                        }}
                        className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-emerald-500"
                    >
                        <option value="all">All Statuses</option>
                        <option value="REQUESTED">Requested</option>
                        <option value="APPROVED">Approved</option>
                        <option value="SCHEDULED">Scheduled</option>
                        <option value="COLLECTED">Collected</option>
                        <option value="AWAITING_PAYMENT">Awaiting Payment</option>
                        <option value="PAID">Paid</option>
                        <option value="COMPLETED">Completed</option>
                        <option value="REJECTED">Rejected</option>
                        <option value="CANCELLED">Cancelled</option>
                    </select>
                </div>

                {/* Requests Table */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                    {paginatedRequests.length === 0 ? (
                        <div className="flex min-h-56 flex-col items-center justify-center gap-3 text-slate-400">
                            <ClipboardList size={40} />

                            <p className="text-sm">
                                No collection requests found.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[950px] text-left">
                                <thead className="bg-slate-50">
                                    <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        <th className="px-5 py-4">Request Number</th>
                                        <th className="px-5 py-4">Customer</th>
                                        <th className="px-5 py-4">City</th>
                                        <th className="px-5 py-4">Created</th>
                                        <th className="px-5 py-4">Waste Weight</th>
                                        <th className="px-5 py-4">Amount</th>
                                        <th className="px-5 py-4">Status</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {paginatedRequests.map((request) => {
                                        const actualWeight =
                                            request.items?.reduce(
                                                (total, item) =>
                                                    total + (item.actualWeight ?? 0),
                                                0
                                            ) ?? 0;

                                        return (
                                            <tr
                                                key={request._id}
                                                className="transition hover:bg-slate-50"
                                            >
                                                <td className="px-5 py-4">
                                                    <span className="font-semibold text-slate-800">
                                                        {request.requestNumber}
                                                    </span>
                                                </td>

                                                <td className="px-5 py-4 text-sm text-slate-600">
                                                    <div>
                                                        <p className="font-medium text-slate-700">
                                                            {request.customerDetails?.name || "Unknown Customer"}
                                                        </p>
                                                        <p className="text-xs text-slate-400">
                                                            {request.customerDetails?.email || ""}
                                                        </p>
                                                    </div>
                                                </td>

                                                <td className="px-5 py-4 text-sm text-slate-600">
                                                    {request.city}
                                                </td>

                                                <td className="px-5 py-4 text-sm text-slate-500">
                                                    {formatDate(request.createdAt)}
                                                </td>

                                                <td className="px-5 py-4 text-sm font-medium text-slate-700">
                                                    {actualWeight.toFixed(2)} kg
                                                </td>

                                                <td className="px-5 py-4 text-sm font-medium text-slate-700">
                                                    {formatCurrency(
                                                        request.finalFee ?? request.estimatedFee
                                                    )}
                                                </td>

                                                <td className="px-5 py-4">
                                                    <span
                                                        className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(request.status)}`}
                                                    >
                                                        {request.status.replaceAll("_", " ")}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4 text-right">
                                                    <button
                                                        onClick={() => router.push(`/admin/requests/${request._id}`)}
                                                        className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-emerald-600"
                                                        title="View Request Details"
                                                    >
                                                        <Eye size={18} />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {filteredRequests.length > 0 && (
                    <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between">

                        <p className="text-sm text-slate-500">
                            Showing{" "}
                            <span className="font-semibold text-slate-800">
                                {(currentPage - 1) * limit + 1}
                            </span>
                            {" - "}
                            <span className="font-semibold text-slate-800">
                                {Math.min(
                                    currentPage * limit,
                                    filteredRequests.length
                                )}
                            </span>
                            {" of "}
                            <span className="font-semibold text-slate-800">
                                {filteredRequests.length}
                            </span>
                            {" requests"}
                        </p>

                        <div className="flex items-center justify-center gap-2">
                            <button
                                onClick={() =>
                                    setCurrentPage((prev) => Math.max(1, prev - 1))
                                }
                                disabled={currentPage === 1}
                                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronLeft size={18} />
                            </button>

                            <span className="rounded-lg bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                                {currentPage} / {Math.max(totalPages, 1)}
                            </span>

                            <button
                                onClick={() =>
                                    setCurrentPage((prev) =>
                                        Math.min(totalPages, prev + 1)
                                    )
                                }
                                disabled={currentPage >= totalPages}
                                className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                            >
                                <ChevronRight size={18} />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}