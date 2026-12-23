"use client";

import { useEffect, useState } from "react";
import { apiRequest } from "@/lib/api";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    X,
    ImagePlus,
    Loader2,
    Package,
} from "lucide-react";

interface WasteCategory {
    _id: string;
    name: string;
    description: string;
    image: string;
    pricePerKg: number;
    isActive: boolean;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    pagination?: {
        currentPage: number;
        perPage: number;
        totalCategories: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPrevPage: boolean;
    };
}

interface CategoryForm {
    name: string;
    description: string;
    image: string;
    pricePerKg: string;
    isActive: boolean;
}

const initialForm: CategoryForm = {
    name: "",
    description: "",
    image: "",
    pricePerKg: "",
    isActive: true,
};

export default function AdminCategoriesPage() {
    const [categories, setCategories] = useState<WasteCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);

    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCategories, setTotalCategories] = useState(0);

    const limit = 10;

    const [modalOpen, setModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [form, setForm] = useState<CategoryForm>(initialForm);
    const [imagePreview, setImagePreview] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [deleteTarget, setDeleteTarget] = useState<WasteCategory | null>(null);
    const [deleting, setDeleting] = useState(false);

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

    const fetchCategories = async () => {
        try {
            setLoading(true);

            const params = new URLSearchParams({
                search,
                status,
                page: String(currentPage),
                limit: String(limit),
            });

            const response = await apiRequest<
                ApiResponse<WasteCategory[]>
            >(`/api/waste-categories?${params.toString()}`);

            setCategories(response.data);
            setTotalCategories(response.pagination?.totalCategories ?? 0);
            setTotalPages(response.pagination?.totalPages ?? 1);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to load categories."
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchCategories();
        }, 400);

        return () => clearTimeout(timer);
    }, [search, status, currentPage]);

    const openCreateModal = () => {
        setEditingId(null);
        setForm(initialForm);
        setImagePreview("");
        setError("");
        setModalOpen(true);
    };

    const openEditModal = (category: WasteCategory) => {
        setEditingId(category._id);

        setForm({
            name: category.name,
            description: category.description,
            image: category.image,
            pricePerKg: String(category.pricePerKg),
            isActive: category.isActive,
        });

        setImagePreview(category.image);
        setError("");
        setModalOpen(true);
    };

    const handleImageUpload = async (
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            setError("Image size must not exceed 5 MB.");
            event.target.value = "";
            return;
        }

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            setError("Only JPEG, PNG, and WEBP images are allowed.");
            event.target.value = "";
            return;
        }

        try {
            setUploading(true);
            setError("");

            const formData = new FormData();
            formData.append("image", file);

            const response = await apiRequest<
                ApiResponse<{ imageUrl: string }>
            >("/api/uploads/category-image", {
                method: "POST",
                body: formData,
            });

            setForm((prev) => ({
                ...prev,
                image: response.data.imageUrl,
            }));

            setImagePreview(response.data.imageUrl);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Image upload failed."
            );
        } finally {
            setUploading(false);
            event.target.value = "";
        }
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!form.image) {
            setError("Please upload a category image.");
            return;
        }

        try {
            setSaving(true);
            setError("");

            const payload = {
                name: form.name.trim(),
                description: form.description.trim(),
                image: form.image,
                pricePerKg: Number(form.pricePerKg),
                isActive: form.isActive,
            };

            if (editingId) {
                await apiRequest(
                    `/api/waste-categories/${editingId}`,
                    {
                        method: "PATCH",
                        body: JSON.stringify(payload),
                    }
                );

                setToast({
                    type: "success",
                    text: "Category updated successfully!",
                });
            } else {
                await apiRequest("/api/waste-categories", {
                    method: "POST",
                    body: JSON.stringify(payload),
                });

                setToast({
                    type: "success",
                    text: "Category created successfully!",
                });
            }

            setModalOpen(false);
            setForm(initialForm);
            setImagePreview("");

            await fetchCategories();
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Failed to save category."
            );
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = (category: WasteCategory) => {
        setDeleteTarget(category);
    };

    const confirmDelete = async () => {
        if (!deleteTarget) return;

        try {
            setDeleting(true);

            const response = await apiRequest<ApiResponse<WasteCategory>>(
                `/api/waste-categories/${deleteTarget._id}`,
                {
                    method: "DELETE",
                }
            );

            setToast({
                type: "success",
                text: response.message,
            });

            setDeleteTarget(null);
            await fetchCategories();
        } catch (err) {
            setToast({
                type: "error",
                text: err instanceof Error
                    ? err.message
                    : "Failed to delete category.",
            });
        } finally {
            setDeleting(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">

            {toast && (
                <div
                    className={`fixed right-5 top-5 z-[100] flex items-center gap-3 rounded-xl border px-5 py-4 shadow-lg transition-all ${toast.type === "success"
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
                            Waste Categories
                        </h1>

                        <p className="mt-2 text-sm text-slate-500">
                            Create and manage waste collection categories.
                        </p>
                    </div>

                    <button
                        onClick={openCreateModal}
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
                    >
                        <Plus size={18} />
                        Add Category
                    </button>
                </div>

                {/* Search, Filter and Summary */}
                <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">

                    <div className="flex flex-col gap-3 sm:flex-row">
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
                                placeholder="Search name or description..."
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
                            <option value="all">All Categories</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                        </select>
                    </div>

                    {/* Total Categories */}
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                        <Package size={18} className="text-emerald-600" />
                        Total Categories:
                        <span className="font-bold text-slate-900">
                            {totalCategories}
                        </span>
                    </div>
                </div>

                {/* Categories Table */}
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                    {loading ? (
                        <div className="flex min-h-64 items-center justify-center">
                            <Loader2 className="animate-spin text-emerald-600" size={30} />
                        </div>
                    ) : categories.length === 0 ? (
                        <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-slate-400">
                            <Package size={40} />
                            <p className="text-sm">
                                No categories found.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[750px] text-left">
                                <thead className="bg-slate-50">
                                    <tr className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                                        <th className="px-6 py-4">Category</th>
                                        <th className="px-6 py-4">Description</th>
                                        <th className="px-6 py-4">Price / KG</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Actions</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100">
                                    {categories.map((category) => (
                                        <tr
                                            key={category._id}
                                            className="transition hover:bg-slate-50"
                                        >
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <img
                                                        src={category.image}
                                                        alt={category.name}
                                                        className="h-12 w-12 rounded-lg border border-slate-200 object-cover"
                                                    />

                                                    <span className="font-semibold text-slate-800">
                                                        {category.name}
                                                    </span>
                                                </div>
                                            </td>

                                            <td className="max-w-xs px-6 py-4 text-sm text-slate-500">
                                                <p className="line-clamp-2">
                                                    {category.description}
                                                </p>
                                            </td>

                                            <td className="px-6 py-4 font-semibold text-slate-700">
                                                ৳{category.pricePerKg.toLocaleString()}
                                            </td>

                                            <td className="px-6 py-4">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${category.isActive
                                                        ? "bg-emerald-50 text-emerald-700"
                                                        : "bg-red-50 text-red-600"
                                                        }`}
                                                >
                                                    {category.isActive
                                                        ? "Active"
                                                        : "Inactive"}
                                                </span>
                                            </td>

                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <button
                                                        onClick={() => openEditModal(category)}
                                                        title="Edit category"
                                                        className="rounded-lg border border-slate-200 p-2 text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600"
                                                    >
                                                        <Pencil size={16} />
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(category)}
                                                        title="Delete category"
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
                {!loading && totalCategories > 0 && (
                    <div className="flex flex-col gap-4 border-t border-gray-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                        {/* Showing Information */}
                        <p className="text-sm text-gray-500">
                            Showing{" "}
                            <span className="font-semibold text-gray-800">
                                {(currentPage - 1) * limit + 1}
                            </span>
                            {" "}to{" "}
                            <span className="font-semibold text-gray-800">
                                {Math.min(currentPage * limit, totalCategories)}
                            </span>
                            {" "}of{" "}
                            <span className="font-semibold text-gray-800">
                                {totalCategories}
                            </span>
                            {" "}categories
                        </p>

                        {/* Pagination Buttons */}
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
                                            ? "Edit Category"
                                            : "Create Category"}
                                    </h2>

                                    <p className="mt-1 text-sm text-slate-500">
                                        Enter the category information below.
                                    </p>
                                </div>

                                <button
                                    onClick={() => setModalOpen(false)}
                                    className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-5 p-6">

                                {/* Category Name */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Category Name
                                    </label>

                                    <input
                                        required
                                        type="text"
                                        value={form.name}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                name: e.target.value,
                                            })
                                        }
                                        placeholder="e.g. Plastic Waste"
                                        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                                    />
                                </div>

                                {/* Description */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Description
                                    </label>

                                    <textarea
                                        required
                                        rows={3}
                                        value={form.description}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                description: e.target.value,
                                            })
                                        }
                                        placeholder="Describe this waste category..."
                                        className="w-full resize-none rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                                    />
                                </div>

                                {/* Image Upload */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Category Image
                                    </label>

                                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 transition hover:border-emerald-400">
                                        {imagePreview ? (
                                            <img
                                                src={imagePreview}
                                                alt="Category preview"
                                                className="mb-3 h-32 w-full rounded-lg object-cover"
                                            />
                                        ) : (
                                            <ImagePlus
                                                size={32}
                                                className="mb-2 text-emerald-600"
                                            />
                                        )}

                                        <span className="text-sm font-medium text-slate-700">
                                            {uploading
                                                ? "Uploading image..."
                                                : "Click to upload image"}
                                        </span>

                                        <span className="mt-1 text-xs text-slate-400">
                                            JPEG, PNG or WEBP (Maximum 5 MB)
                                        </span>

                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            onChange={handleImageUpload}
                                            disabled={uploading}
                                            className="hidden"
                                        />
                                    </label>
                                </div>

                                {/* Price */}
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Price Per KG (৳)
                                    </label>

                                    <input
                                        required
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={form.pricePerKg}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                pricePerKg: e.target.value,
                                            })
                                        }
                                        placeholder="Enter price per kg"
                                        className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                                    />
                                </div>

                                {/* Status */}
                                <div className="flex items-center justify-between rounded-lg bg-slate-50 p-4">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-800">
                                            Category Status
                                        </p>

                                        <p className="mt-1 text-xs text-slate-500">
                                            Inactive categories cannot be selected by customers.
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setForm({
                                                ...form,
                                                isActive: !form.isActive,
                                            })
                                        }
                                        className={`relative h-6 w-11 rounded-full transition ${form.isActive
                                            ? "bg-emerald-600"
                                            : "bg-slate-300"
                                            }`}
                                    >
                                        <span
                                            className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${form.isActive
                                                ? "left-6"
                                                : "left-1"
                                                }`}
                                        />
                                    </button>
                                </div>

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
                                        disabled={saving || uploading}
                                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {(saving || uploading) && (
                                            <Loader2 size={16} className="animate-spin" />
                                        )}

                                        {saving
                                            ? "Saving..."
                                            : editingId
                                                ? "Update Category"
                                                : "Create Category"}
                                    </button>
                                </div>

                            </form>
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
                                Delete Category?
                            </h2>

                            <p className="mt-2 text-sm leading-relaxed text-slate-500">
                                Are you sure you want to delete{" "}
                                <span className="font-semibold text-slate-800">
                                    {deleteTarget.name}
                                </span>
                                ? This action cannot be undone.
                            </p>

                            <div className="mt-6 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setDeleteTarget(null)}
                                    disabled={deleting}
                                    className="rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="button"
                                    onClick={confirmDelete}
                                    disabled={deleting}
                                    className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {deleting && (
                                        <Loader2 size={16} className="animate-spin" />
                                    )}

                                    {deleting ? "Deleting..." : "Delete"}
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </main>
    );
}
