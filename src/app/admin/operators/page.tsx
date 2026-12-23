"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import { useRouter } from "next/navigation";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    Loader2,
    Users,
    Phone,
    Mail,
    UserRound,
    Eye,
    EyeOff,
} from "lucide-react";

interface Operator {
    _id: string;
    userId: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;
    createdAt: string;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    pagination?: {
        currentPage: number;
        perPage: number;
        totalOperators: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

interface OperatorForm {
    fullName: string;
    email: string;
    phoneNumber: string;
    temporaryPassword: string;
}

const initialForm: OperatorForm = {
    fullName: "",
    email: "",
    phoneNumber: "",
    temporaryPassword: "",
};


export default function AdminOperatorsPage() {
    const router = useRouter();

    const [operators, setOperators] = useState<Operator[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [sortOrder, setSortOrder] = useState("desc");

    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalOperators, setTotalOperators] = useState(0);

    const limit = 10;

    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<OperatorForm>(initialForm);
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");

    const [deleteTarget, setDeleteTarget] = useState<Operator | null>(null);
    const [deleting, setDeleting] = useState(false);

    const [statusTarget, setStatusTarget] = useState<Operator | null>(null);
    const [updatingStatus, setUpdatingStatus] = useState(false);

    const [toast, setToast] = useState<{
        type: "success" | "error";
        text: string;
    } | null>(null);

    useEffect(() => {
        if (!toast) return;

        const timer = setTimeout(() => {
            setToast(null);
        }, 3000);

        return () => clearTimeout(timer);
    }, [toast]);

    // Fetch Operators
    const fetchOperators = async () => {
        try {
            setLoading(true);

            const params = new URLSearchParams({
                search,
                status,
                sortBy: "createdAt",
                sortOrder,
                page: String(currentPage),
                limit: String(limit),
            });

            const response = await apiRequest<ApiResponse<Operator[]>>(
                `/api/operators?${params.toString()}`
            );

            setOperators(response.data);
            setTotalOperators(
                response.pagination?.totalOperators ?? 0
            );
            setTotalPages(response.pagination?.totalPages ?? 1);
        } catch (err) {
            setToast({
                type: "error",
                text:
                    err instanceof Error
                        ? err.message
                        : "Failed to load operators.",
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchOperators();
        }, 400);

        return () => clearTimeout(timer);
    }, [search, status, sortOrder, currentPage]);

    // Create Modal
    const openCreateModal = () => {
        setEditingId(null);
        setForm(initialForm);
        setError("");
        setModalOpen(true);
    };

    // Edit Modal
    const openEditModal = (operator: Operator) => {
        setEditingId(operator._id);

        setForm({
            fullName: operator.fullName,
            email: operator.email,
            phoneNumber: operator.phoneNumber,
            temporaryPassword: "",
        });

        setError("");
        setModalOpen(true);
    };

    // Create / Update Operator
    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!editingId && !form.temporaryPassword.trim()) {
            setError("Temporary password is required.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            const payload = {
                fullName: form.fullName.trim(),
                email: form.email.trim(),
                phoneNumber: form.phoneNumber.trim(),
                ...(!editingId && {
                    temporaryPassword: form.temporaryPassword,
                }),
            };

            if (editingId) {
                await apiRequest(
                    `/api/operators/${editingId}`,
                    {
                        method: "PATCH",
                        body: JSON.stringify(payload),
                    }
                );

                setToast({
                    type: "success",
                    text: "Operator updated successfully!",
                });
            } else {
                await apiRequest("/api/operators", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });

                setToast({
                    type: "success",
                    text: "Operator created successfully!",
                });
            }

            setModalOpen(false);
            setForm(initialForm);

            await fetchOperators();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to save operator."
            );
        } finally {
            setSaving(false);
        }
    };

    // Toggle Operator Status
    const confirmStatusChange = async () => {
        if (!statusTarget) return;

        try {
            setUpdatingStatus(true);

            await apiRequest(
                `/api/operators/${statusTarget._id}/status`,
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        isActive: !statusTarget.isActive,
                    }),
                }
            );

            setToast({
                type: "success",
                text: `Operator ${statusTarget.isActive ? "deactivated" : "activated"
                    } successfully!`,
            });

            setStatusTarget(null);
            await fetchOperators();
        } catch (err) {
            setToast({
                type: "error",
                text:
                    err instanceof Error
                        ? err.message
                        : "Failed to update operator status.",
            });
        } finally {
            setUpdatingStatus(false);
        }
    };

    // Delete Operator
    const confirmDelete = async () => {
        if (!deleteTarget) return;

        try {
            setDeleting(true);

            const response = await apiRequest<ApiResponse<Operator>>(
                `/api/operators/${deleteTarget._id}`,
                {
                    method: "DELETE",
                }
            );

            setToast({
                type: "success",
                text: response.message || "Operator deleted successfully!",
            });

            setDeleteTarget(null);

            await fetchOperators();
        } catch (err) {
            setToast({
                type: "error",
                text:
                    err instanceof Error
                        ? err.message
                        : "Failed to delete operator.",
            });
        } finally {
            setDeleting(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
            {/* Toast */}
            {toast && (
                <div
                    className={`fixed right-5 top-5 z-[100] flex items-center gap-3 rounded-xl border px-5 py-4 shadow-lg ${toast.type === "success"
                        ? "border-emerald-200 bg-white text-emerald-700"
                        : "border-red-200 bg-white text-red-600"
                        }`}
                >
                    <span className="text-lg">
                        {toast.type === "success" ? "✓" : "✕"}
                    </span>

                    <p className="text-sm font-medium">{toast.text}</p>

                    <button
                        onClick={() => setToast(null)}
                        className="ml-3 text-slate-400 hover:text-slate-700"
                    >
                        <X size={16} />
                    </button>
                </div>
            )}

            <div className="mx-auto max-w-7xl space-y-6">
                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                            Manage Operators
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Create and manage waste collection operators.
                        </p>
                    </div>

                    <button
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                        <Plus size={18} />
                        Add Operator
                    </button>
                </div>

                {/* Search, Filter and Summary */}
                <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                            {/* Search */}
                            <div className="relative w-full sm:w-72">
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
                                    placeholder="Search name, email or phone..."
                                    className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                                />
                            </div>

                            {/* Status Filter */}
                            <select
                                value={status}
                                onChange={(e) => {
                                    setStatus(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-emerald-500"
                            >
                                <option value="all">All Operators</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                            {/* Sort Order */}
                            <select
                                value={sortOrder}
                                onChange={(e) => {
                                    setSortOrder(e.target.value);
                                    setCurrentPage(1);
                                }}
                                className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm text-slate-600 outline-none focus:border-emerald-500"
                            >
                                <option value="desc">Newest First</option>
                                <option value="asc">Oldest First</option>
                            </select>

                            {/* Total Operators */}
                            <div className="flex items-center gap-2 text-sm text-slate-500">
                                <Users size={18} className="text-emerald-600" />
                                Total Operators:
                                <span className="font-bold text-slate-900">
                                    {totalOperators}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Operators Table */}
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                        {loading ? (
                            <div className="flex min-h-64 items-center justify-center">
                                <Loader2
                                    className="animate-spin text-emerald-600"
                                    size={30}
                                />
                            </div>
                        ) : operators.length === 0 ? (
                            <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-slate-400">
                                <Users size={40} />

                                <p className="text-sm">
                                    No operators found.
                                </p>
                            </div>
                        ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full min-w-[850px] text-left">
                                    <thead className="bg-slate-50">
                                        <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                            <th className="px-6 py-4">Operator</th>
                                            <th className="px-6 py-4">Phone</th>
                                            <th className="px-6 py-4">Joined</th>
                                            <th className="px-6 py-4">Status</th>
                                            <th className="px-6 py-4 text-right">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody className="divide-y divide-slate-100">
                                        {operators.map((operator) => (
                                            <tr
                                                key={operator._id}
                                                className="transition hover:bg-slate-50"
                                            >
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center gap-3">

                                                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                                                            <UserRound size={21} />
                                                        </div>

                                                        <div>
                                                            <p className="font-semibold text-slate-800">
                                                                {operator.fullName}
                                                            </p>

                                                            <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                                                                <Mail size={12} />
                                                                {operator.email}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <p className="flex items-center gap-2 text-sm text-slate-600">
                                                        <Phone
                                                            size={14}
                                                            className="text-slate-400"
                                                        />
                                                        {operator.phoneNumber}
                                                    </p>
                                                </td>

                                                <td className="px-6 py-4 text-sm text-slate-500">
                                                    {new Date(
                                                        operator.createdAt
                                                    ).toLocaleDateString()}
                                                </td>

                                                <td className="px-6 py-4">
                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${operator.isActive
                                                            ? "bg-emerald-50 text-emerald-700"
                                                            : "bg-red-50 text-red-600"
                                                            }`}
                                                    >
                                                        {operator.isActive
                                                            ? "Active"
                                                            : "Inactive"}
                                                    </span>
                                                </td>

                                                <td className="px-6 py-4">
                                                    <div className="flex justify-end gap-2">

                                                        <button
                                                            onClick={() =>
                                                                router.push(`/admin/operators/${operator._id}`)
                                                            }
                                                            title="View operator details"
                                                            className="rounded-lg border border-slate-200 p-2 text-blue-600 transition hover:border-blue-200 hover:bg-blue-50"
                                                        >
                                                            <Eye size={16} />
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                openEditModal(operator)
                                                            }
                                                            title="Edit operator"
                                                            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600"
                                                        >
                                                            <Pencil size={16} />
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                setStatusTarget(operator)
                                                            }
                                                            title={
                                                                operator.isActive
                                                                    ? "Deactivate operator"
                                                                    : "Activate operator"
                                                            }
                                                            className={`rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold transition ${operator.isActive
                                                                ? "text-amber-600 hover:border-amber-200 hover:bg-amber-50"
                                                                : "text-emerald-600 hover:border-emerald-200 hover:bg-emerald-50"
                                                                }`}
                                                        >
                                                            {operator.isActive
                                                                ? "Deactivate"
                                                                : "Activate"}
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                setDeleteTarget(operator)
                                                            }
                                                            title="Delete operator"
                                                            className="rounded-lg border border-slate-200 p-2 text-red-500 transition hover:border-red-200 hover:bg-red-50"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>

                    {/* Pagination */}
                    {!loading && totalOperators > 0 && (
                        <div className="flex flex-col gap-4 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-gray-500">
                                Showing{" "}
                                <span className="font-semibold text-gray-800">
                                    {(currentPage - 1) * limit + 1}
                                </span>
                                {" "}to{" "}
                                <span className="font-semibold text-gray-800">
                                    {Math.min(currentPage * limit, totalOperators)}
                                </span>
                                {" "}of{" "}
                                <span className="font-semibold text-gray-800">
                                    {totalOperators}
                                </span>
                                {" "}operators
                            </p>

                            <div className="flex items-center justify-between gap-2 sm:justify-end">
                                <button
                                    onClick={() =>
                                        setCurrentPage((prev) => Math.max(1, prev - 1))
                                    }
                                    disabled={currentPage <= 1}
                                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Previous
                                </button>

                                {totalPages > 0 && (
                                    <div className="flex items-center gap-1">
                                        {Array.from(
                                            { length: totalPages },
                                            (_, index) => index + 1
                                        ).map((pageNumber) => (
                                            <button
                                                key={pageNumber}
                                                onClick={() => setCurrentPage(pageNumber)}
                                                className={`h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition ${currentPage === pageNumber
                                                        ? "bg-green-600 text-white"
                                                        : "text-gray-600 hover:bg-gray-100"
                                                    }`}
                                            >
                                                {pageNumber}
                                            </button>
                                        ))}
                                    </div>
                                )}

                                <button
                                    onClick={() =>
                                        setCurrentPage((prev) =>
                                            Math.min(totalPages, prev + 1)
                                        )
                                    }
                                    disabled={currentPage >= totalPages || totalPages === 0}
                                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Create / Edit Modal */}
                    {modalOpen && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
                            <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
                                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
                                    <div>
                                        <h2 className="text-xl font-bold text-slate-900">
                                            {editingId
                                                ? "Edit Operator"
                                                : "Create Operator"}
                                        </h2>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Enter the operator information below.
                                        </p>
                                    </div>

                                    <button
                                        onClick={() => setModalOpen(false)}
                                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                                    >
                                        <X size={20} />
                                    </button>
                                </div>

                                <form
                                    onSubmit={handleSubmit}
                                    className="space-y-5 p-6"
                                >
                                    {/* Full Name */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700">
                                            Full Name
                                        </label>

                                        <input
                                            required
                                            type="text"
                                            value={form.fullName}
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    fullName: e.target.value,
                                                })
                                            }
                                            placeholder="Enter full name"
                                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700">
                                            Email Address
                                        </label>

                                        <input
                                            required
                                            type="email"
                                            value={form.email}
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    email: e.target.value,
                                                })
                                            }
                                            placeholder="operator@example.com"
                                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                                        />
                                    </div>

                                    {/* Phone */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-700">
                                            Phone Number
                                        </label>

                                        <input
                                            required
                                            type="tel"
                                            value={form.phoneNumber}
                                            onChange={(e) =>
                                                setForm({
                                                    ...form,
                                                    phoneNumber: e.target.value,
                                                })
                                            }
                                            placeholder="Enter phone number"
                                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                                        />
                                    </div>

                                    {/* Temporary Password */}
                                    {!editingId && (
                                        <div>
                                            <label className="mb-2 block text-sm font-medium text-slate-700">
                                                Temporary Password
                                            </label>

                                            <div className="relative">
                                                <input
                                                    required
                                                    type={showPassword ? "text" : "password"}
                                                    minLength={8}
                                                    value={form.temporaryPassword}
                                                    onChange={(e) =>
                                                        setForm({
                                                            ...form,
                                                            temporaryPassword: e.target.value,
                                                        })
                                                    }
                                                    placeholder="Enter temporary password"
                                                    className="w-full rounded-lg border border-slate-200 px-4 py-3 pr-12 text-sm outline-none focus:border-emerald-500"
                                                />

                                                <button
                                                    type="button"
                                                    onClick={() => setShowPassword((prev) => !prev)}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                                >
                                                    {showPassword ? (
                                                        <EyeOff size={19} />
                                                    ) : (
                                                        <Eye size={19} />
                                                    )}
                                                </button>
                                            </div>

                                            <p className="mt-1 text-xs text-slate-400">
                                                The operator will use this password to sign in.
                                            </p>
                                        </div>
                                    )}

                                    {error && (
                                        <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                                            {error}
                                        </p>
                                    )}

                                    {/* Actions */}
                                    <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                                        <button
                                            type="button"
                                            onClick={() => setModalOpen(false)}
                                            className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                            type="submit"
                                            disabled={saving}
                                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {saving && (
                                                <Loader2
                                                    size={16}
                                                    className="animate-spin"
                                                />
                                            )}

                                            {saving
                                                ? "Saving..."
                                                : editingId
                                                    ? "Update Operator"
                                                    : "Create Operator"}
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    )}

                    {/* Status Confirmation Modal */}
                    {statusTarget && (
                        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
                            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                                <h2 className="text-xl font-bold text-slate-900">
                                    {statusTarget.isActive
                                        ? "Deactivate Operator?"
                                        : "Activate Operator?"}
                                </h2>

                                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                    Are you sure you want to{" "}
                                    {statusTarget.isActive
                                        ? "deactivate"
                                        : "activate"}{" "}
                                    <span className="font-semibold text-slate-800">
                                        {statusTarget.fullName}
                                    </span>
                                    ?
                                </p>

                                <div className="mt-6 flex justify-end gap-3">
                                    <button
                                        onClick={() => setStatusTarget(null)}
                                        disabled={updatingStatus}
                                        className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={confirmStatusChange}
                                        disabled={updatingStatus}
                                        className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                                    >
                                        {updatingStatus && (
                                            <Loader2
                                                size={16}
                                                className="animate-spin"
                                            />
                                        )}

                                        Confirm
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Delete Confirmation Modal */}
                    {deleteTarget && (
                        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
                            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
                                    <Trash2 size={24} />
                                </div>

                                <h2 className="mt-4 text-xl font-bold text-slate-900">
                                    Delete Operator?
                                </h2>

                                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                    Are you sure you want to delete{" "}
                                    <span className="font-semibold text-slate-800">
                                        {deleteTarget.fullName}
                                    </span>
                                    ?
                                </p>

                                <div className="mt-6 flex justify-end gap-3">
                                    <button
                                        onClick={() => setDeleteTarget(null)}
                                        disabled={deleting}
                                        className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                    >
                                        Cancel
                                    </button>

                                    <button
                                        onClick={confirmDelete}
                                        disabled={deleting}
                                        className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {deleting && (
                                            <Loader2
                                                size={16}
                                                className="animate-spin"
                                            />
                                        )}

                                        {deleting ? "Deleting..." : "Delete"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}