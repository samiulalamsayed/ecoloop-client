"use client";

import { useEffect, useState } from "react";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    MapPin,
    X,
    Loader2,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";

interface ServiceArea {
    _id: string;
    name: string;
    city: string;
    description: string;
    isActive: boolean;
    createdAt: string;
}

interface AreaFormData {
    name: string;
    city: string;
    description: string;
    isActive: boolean;
}

const initialFormData: AreaFormData = {
    name: "",
    city: "",
    description: "",
    isActive: true,
};

export default function AdminAreasPage() {
    const [areas, setAreas] = useState<ServiceArea[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const [showForm, setShowForm] = useState(false);
    const [editingArea, setEditingArea] = useState<ServiceArea | null>(null);
    const [formData, setFormData] = useState<AreaFormData>(initialFormData);

    const [deletingArea, setDeletingArea] = useState<ServiceArea | null>(null);
    const [deleting, setDeleting] = useState(false);

    const fetchAreas = async () => {
        try {
            setLoading(true);

            const response = await apiRequest<{
                success: boolean;
                data: ServiceArea[];
            }>("/api/service-areas");

            setAreas(response.data);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to load service areas."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAreas();
    }, []);

    const openCreateModal = () => {
        setEditingArea(null);
        setFormData(initialFormData);
        setShowForm(true);
    };

    const openEditModal = (area: ServiceArea) => {
        setEditingArea(area);
        setFormData({
            name: area.name,
            city: area.city,
            description: area.description,
            isActive: area.isActive,
        });
        setShowForm(true);
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (
            !formData.name.trim() ||
            !formData.city.trim() ||
            !formData.description.trim()
        ) {
            toast.error("Please fill in all required fields.");
            return;
        }

        try {
            setSaving(true);

            const endpoint = editingArea
                ? `/api/service-areas/${editingArea._id}`
                : "/api/service-areas";

            const response = await apiRequest<{
                success: boolean;
                message: string;
            }>(endpoint, {
                method: editingArea ? "PATCH" : "POST",
                body: JSON.stringify({
                    name: formData.name.trim(),
                    city: formData.city.trim(),
                    description: formData.description.trim(),
                    isActive: formData.isActive,
                }),
            });

            if (response.success) {
                toast.success(response.message);
                setShowForm(false);
                setFormData(initialFormData);
                setEditingArea(null);
                await fetchAreas();
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to save service area."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleToggleStatus = async (area: ServiceArea) => {
        try {
            const response = await apiRequest<{
                success: boolean;
                message: string;
            }>(`/api/service-areas/${area._id}`, {
                method: "PATCH",
                body: JSON.stringify({
                    isActive: !area.isActive,
                }),
            });

            if (response.success) {
                toast.success(
                    area.isActive
                        ? "Service area deactivated successfully!"
                        : "Service area activated successfully!"
                );

                await fetchAreas();
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update service area status."
            );
        }
    };

    const handleDelete = async () => {
        if (!deletingArea) return;

        try {
            setDeleting(true);

            const response = await apiRequest<{
                success: boolean;
                message: string;
            }>(`/api/service-areas/${deletingArea._id}`, {
                method: "DELETE",
            });

            if (response.success) {
                toast.success(response.message);
                setDeletingArea(null);
                await fetchAreas();
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to delete service area."
            );
        } finally {
            setDeleting(false);
        }
    };

    const filteredAreas = areas.filter((area) => {
        const searchTerm = search.toLowerCase();

        const matchesSearch =
            area.name.toLowerCase().includes(searchTerm) ||
            area.city.toLowerCase().includes(searchTerm) ||
            area.description.toLowerCase().includes(searchTerm);

        const matchesStatus =
            statusFilter === "all" ||
            (statusFilter === "active" && area.isActive) ||
            (statusFilter === "inactive" && !area.isActive);

        return matchesSearch && matchesStatus;
    });

    const totalPages = Math.ceil(filteredAreas.length / itemsPerPage);

    const paginatedAreas = filteredAreas.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const activeCount = areas.filter((area) => area.isActive).length;
    const inactiveCount = areas.length - activeCount;

    useEffect(() => {
        setCurrentPage(1);
    }, [search, statusFilter]);

    return (
        <div className="space-y-6">
            {/* Page Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Collection Areas
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage service areas available for waste collection.
                    </p>
                </div>

                <button
                    onClick={openCreateModal}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                >
                    <Plus size={18} />
                    Add Service Area
                </button>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">Total Areas</p>
                    <p className="mt-2 text-2xl font-bold text-slate-800">
                        {areas.length}
                    </p>
                </div>

                <div className="rounded-xl border border-green-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">Active Areas</p>
                    <p className="mt-2 text-2xl font-bold text-green-600">
                        {activeCount}
                    </p>
                </div>

                <div className="rounded-xl border border-red-200 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">Inactive Areas</p>
                    <p className="mt-2 text-2xl font-bold text-red-600">
                        {inactiveCount}
                    </p>
                </div>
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
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search by area name, city or description..."
                        className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                    />
                </div>

                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm outline-none focus:border-green-500"
                >
                    <option value="all">All Status</option>
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                </select>
            </div>

            {/* Areas Table */}
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                {loading ? (
                    <div className="flex items-center justify-center py-16">
                        <Loader2 className="animate-spin text-green-600" size={28} />
                    </div>
                ) : paginatedAreas.length === 0 ? (
                    <div className="py-16 text-center">
                        <MapPin className="mx-auto text-slate-300" size={38} />
                        <p className="mt-3 font-medium text-slate-600">
                            No service areas found.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[750px] text-left">
                                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                                    <tr>
                                        <th className="px-5 py-4">Area Name</th>
                                        <th className="px-5 py-4">City / District</th>
                                        <th className="px-5 py-4">Description</th>
                                        <th className="px-5 py-4">Status</th>
                                        <th className="px-5 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {paginatedAreas.map((area) => (
                                        <tr key={area._id} className="hover:bg-slate-50">
                                            <td className="px-5 py-4">
                                                <div className="flex items-center gap-2 font-medium text-slate-800">
                                                    <MapPin
                                                        size={16}
                                                        className="text-green-600"
                                                    />
                                                    {area.name}
                                                </div>
                                            </td>

                                            <td className="px-5 py-4 text-sm text-slate-600">
                                                {area.city}
                                            </td>

                                            <td className="max-w-xs px-5 py-4 text-sm text-slate-500">
                                                <p className="line-clamp-2">
                                                    {area.description}
                                                </p>
                                            </td>

                                            <td className="px-5 py-4">
                                                <button
                                                    onClick={() =>
                                                        handleToggleStatus(area)
                                                    }
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${area.isActive
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                        }`}
                                                >
                                                    {area.isActive
                                                        ? "Active"
                                                        : "Inactive"}
                                                </button>
                                            </td>

                                            <td className="px-5 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() =>
                                                            openEditModal(area)
                                                        }
                                                        title="Edit"
                                                        className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                                                    >
                                                        <Pencil size={17} />
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            setDeletingArea(area)
                                                        }
                                                        title="Delete"
                                                        className="rounded-lg p-2 text-red-600 transition hover:bg-red-50"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Pagination */}
                        <div className="flex flex-col gap-4 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-sm text-gray-500">
                                Showing{" "}
                                {filteredAreas.length > 0
                                    ? (currentPage - 1) * itemsPerPage + 1
                                    : 0}
                                {" "}to{" "}
                                {Math.min(
                                    currentPage * itemsPerPage,
                                    filteredAreas.length
                                )}
                                {" "}of {filteredAreas.length} areas
                            </p>

                            <div className="flex items-center justify-between gap-2 sm:justify-end">
                                <button
                                    onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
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
                    </>
                )}
            </div>

            {/* Create / Edit Modal */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-slate-800">
                                {editingArea
                                    ? "Edit Service Area"
                                    : "Create Service Area"}
                            </h2>

                            <button
                                onClick={() => setShowForm(false)}
                                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Area Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            name: e.target.value,
                                        })
                                    }
                                    placeholder="e.g. Dhanmondi"
                                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    City / District *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={formData.city}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            city: e.target.value,
                                        })
                                    }
                                    placeholder="e.g. Dhaka"
                                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-sm font-medium text-slate-700">
                                    Short Description *
                                </label>
                                <textarea
                                    required
                                    rows={3}
                                    value={formData.description}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            description: e.target.value,
                                        })
                                    }
                                    placeholder="Describe this service area..."
                                    className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                                />
                            </div>

                            <label className="flex cursor-pointer items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={formData.isActive}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            isActive: e.target.checked,
                                        })
                                    }
                                    className="h-4 w-4 accent-green-600"
                                />
                                <span className="text-sm font-medium text-slate-700">
                                    Active Service Area
                                </span>
                            </label>

                            <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row sm:justify-end">
                                <button
                                    type="button"
                                    onClick={() => setShowForm(false)}
                                    disabled={saving}
                                    className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={saving}
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                                >
                                    {saving && (
                                        <Loader2 size={16} className="animate-spin" />
                                    )}
                                    {editingArea ? "Update Area" : "Create Area"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deletingArea && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
                            <Trash2 size={22} />
                        </div>

                        <h2 className="text-lg font-bold text-slate-800">
                            Delete Service Area?
                        </h2>

                        <p className="mt-2 text-sm leading-6 text-slate-500">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-slate-700">
                                {deletingArea.name}
                            </span>
                            ? This action cannot be undone. Areas with existing
                            collection requests cannot be deleted.
                        </p>

                        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                onClick={() => setDeletingArea(null)}
                                disabled={deleting}
                                className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleDelete}
                                disabled={deleting}
                                className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                            >
                                {deleting && (
                                    <Loader2 size={16} className="animate-spin" />
                                )}
                                Yes, Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
