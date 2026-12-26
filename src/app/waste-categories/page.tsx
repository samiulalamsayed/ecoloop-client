"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { publicRequest } from "@/lib/api";
import {
    ArrowRight,
    Recycle,
    Leaf,
    Search,
    X,
    CheckCircle2,
    LoaderCircle,
    Package,
    Banknote,
    Info,
    RefreshCw,
    Sparkles,
    ChevronRight,
    Sprout,
} from "lucide-react";

interface WasteCategory {
    _id: string;
    name: string;
    description?: string;
    image?: string;
    pricePerKg?: number;
    isActive: boolean;

    // Optional fields: displayed only if provided by the backend.
    acceptedWaste?: string[];
    acceptedItems?: string[];
    examples?: string[];
}

interface CategoryApiResponse {
    success: boolean;
    message: string;
    data: WasteCategory[];
}

export default function WasteCategoriesPage() {
    const [categories, setCategories] = useState<WasteCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [selectedCategory, setSelectedCategory] =
        useState<WasteCategory | null>(null);

    async function fetchCategories() {
        try {
            setLoading(true);
            setError("");

            const response =
                await publicRequest<CategoryApiResponse>(
                    "/api/waste-categories"
                );

            const activeCategories = Array.isArray(response.data)
                ? response.data.filter(
                    (category) => category.isActive === true
                )
                : [];

            setCategories(activeCategories);
        } catch (error) {
            console.error("Waste categories loading error:", error);

            setError(
                error instanceof Error
                    ? error.message
                    : "Failed to load waste categories."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCategories();
    }, []);

    const filteredCategories = useMemo(() => {
        const searchTerm = search.trim().toLowerCase();

        if (!searchTerm) return categories;

        return categories.filter(
            (category) =>
                category.name.toLowerCase().includes(searchTerm) ||
                category.description?.toLowerCase().includes(searchTerm)
        );
    }, [categories, search]);

    const formatPrice = (price?: number) => {
        if (price === undefined || price === null) {
            return null;
        }

        return `৳${Number(price).toLocaleString("en-BD")}`;
    };

    const getAcceptedWaste = (category: WasteCategory) => {
        return (
            category.acceptedWaste ||
            category.acceptedItems ||
            category.examples ||
            []
        );
    };

    return (
        <main className="min-h-screen bg-[#f7faf7]">

            {/* Waste Categories Hero Banner */}
            <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#087A55] via-[#07965B] to-[#08A94E]">

                {/* Decorative Background */}
                <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full border-[45px] border-white/[0.06]" />
                <div className="pointer-events-none absolute -bottom-40 right-1/4 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />
                <div className="pointer-events-none absolute left-1/2 top-0 h-full w-px bg-white/[0.06]" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-5 py-9 sm:grid-cols-[1fr_220px] sm:py-10 lg:grid-cols-[1fr_280px] lg:px-8">

                    {/* Left Content */}
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-bold tracking-wide text-white backdrop-blur-sm">
                            <Recycle size={15} />
                            ECOLOOP · WASTE MANAGEMENT
                        </div>

                        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
                            Every Waste Has{" "}
                            <span className="text-[#C5FFD9]">
                                a New Purpose.
                            </span>
                        </h1>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
                            Discover the materials we collect and learn how
                            responsible recycling helps create a cleaner,
                            more sustainable future.
                        </p>

                        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white sm:text-sm">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={16} className="text-[#B8FFD0]" />
                                Responsible Collection
                            </span>

                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={16} className="text-[#B8FFD0]" />
                                Transparent Pricing
                            </span>
                        </div>
                    </div>

                    {/* Right Brand Visual */}
                    <div className="relative hidden h-44 items-center justify-center sm:flex lg:h-48">

                        <div className="absolute h-40 w-40 rounded-full border border-white/20 lg:h-48 lg:w-48" />

                        <div className="absolute h-32 w-32 rounded-full border border-dashed border-white/30 lg:h-40 lg:w-40" />

                        <div className="relative flex h-24 w-24 items-center justify-center rounded-[1.75rem] border border-white/30 bg-white/15 text-white shadow-2xl backdrop-blur-md lg:h-28 lg:w-28">
                            <Recycle size={60} strokeWidth={1.5} />
                        </div>

                        <div className="absolute right-5 top-1 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#087A55] shadow-lg">
                            <Leaf size={23} />
                        </div>

                        <div className="absolute bottom-1 left-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#087A55] shadow-lg">
                            <Sprout size={23} />
                        </div>

                        <div className="absolute right-12 bottom-5 h-2.5 w-2.5 rounded-full bg-[#C5FFD9]" />
                        <div className="absolute left-10 top-5 h-2 w-2 rounded-full bg-white/70" />
                    </div>
                </div>

                {/* Bottom Accent */}
                <div className="h-1 w-full bg-gradient-to-r from-[#B8FFD0]/20 via-white/40 to-[#B8FFD0]/20" />
            </section>

            {/* Categories Section */}
            <section className="px-5 pb-20 pt-12 sm:pt-16 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* Section Header */}
                    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
                        <div>
                            <div className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-green-700">
                                <Recycle size={17} />
                                Available Categories
                            </div>

                            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                                What Can We Collect?
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                                Explore our available waste collection
                                categories and find the right option
                                for your recyclable materials.
                            </p>
                        </div>

                        {/* Search */}
                        <div className="relative w-full md:max-w-xs">
                            <Search
                                size={19}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                value={search}
                                onChange={(event) =>
                                    setSearch(event.target.value)
                                }
                                placeholder="Search categories..."
                                className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-green-500 focus:ring-4 focus:ring-green-500/10"
                            />
                        </div>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="flex min-h-80 flex-col items-center justify-center">
                            <LoaderCircle
                                size={38}
                                className="animate-spin text-green-600"
                            />

                            <p className="mt-4 text-sm font-medium text-gray-500">
                                Loading available categories...
                            </p>
                        </div>
                    )}

                    {/* Error State */}
                    {!loading && error && (
                        <div className="mt-12 rounded-3xl border border-red-100 bg-white px-5 py-16 text-center shadow-sm">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                                <Info size={32} />
                            </div>

                            <h3 className="mt-5 text-xl font-bold text-gray-900">
                                Unable to Load Categories
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                {error}
                            </p>

                            <button
                                onClick={fetchCategories}
                                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-bold text-white transition hover:bg-green-700"
                            >
                                <RefreshCw size={16} />
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && categories.length === 0 && (
                        <div className="mt-12 rounded-3xl border border-dashed border-green-200 bg-white px-5 py-20 text-center">
                            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-green-50 text-green-600">
                                <Recycle size={40} />
                            </div>

                            <h3 className="mt-6 text-xl font-bold text-gray-900">
                                No Categories Available
                            </h3>

                            <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-gray-500">
                                There are currently no active waste
                                collection categories available.
                                Please check back later.
                            </p>
                        </div>
                    )}

                    {/* Search Empty State */}
                    {!loading &&
                        !error &&
                        categories.length > 0 &&
                        filteredCategories.length === 0 && (
                            <div className="mt-12 rounded-3xl border border-gray-200 bg-white px-5 py-16 text-center">
                                <Search
                                    size={36}
                                    className="mx-auto text-gray-400"
                                />

                                <h3 className="mt-4 text-lg font-bold text-gray-900">
                                    No Matching Categories
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Try searching with a different keyword.
                                </p>
                            </div>
                        )}

                    {/* Category Grid */}
                    {!loading &&
                        !error &&
                        filteredCategories.length > 0 && (
                            <>
                                <div className="mb-5 mt-10 flex items-center justify-between">
                                    <p className="text-sm text-gray-500">
                                        Showing{" "}
                                        <span className="font-bold text-gray-900">
                                            {filteredCategories.length}
                                        </span>{" "}
                                        categories
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                                    {filteredCategories.map((category) => (
                                        <article
                                            key={category._id}
                                            className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
                                        >
                                            {/* Category Image */}
                                            <div className="relative aspect-[4/3] overflow-hidden bg-green-50">
                                                {category.image ? (
                                                    <Image
                                                        src={category.image}
                                                        alt={category.name}
                                                        fill
                                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center">
                                                        <Recycle size={48} className="text-green-600/50" />
                                                    </div>
                                                )}

                                                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-green-700 shadow-sm">
                                                    Available
                                                </span>
                                            </div>

                                            {/* Category Information */}
                                            <div className="flex flex-1 flex-col p-5">
                                                <h3 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-green-700">
                                                    {category.name}
                                                </h3>

                                                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-gray-500">
                                                    {category.description ||
                                                        "Discover this waste collection category."}
                                                </p>

                                                {/* Price */}
                                                <div className="mt-5 border-t border-gray-100 pt-4">
                                                    <p className="text-xs font-medium text-gray-400">
                                                        Collection Price
                                                    </p>

                                                    <p className="mt-1 text-lg font-bold text-green-700">
                                                        {formatPrice(category.pricePerKg) ?? "Contact us"}
                                                        {category.pricePerKg !== undefined &&
                                                            category.pricePerKg !== null && (
                                                                <span className="ml-1 text-xs font-medium text-gray-400">
                                                                    / kg
                                                                </span>
                                                            )}
                                                    </p>
                                                </div>

                                                {/* Single Details Button */}
                                                <button
                                                    onClick={() => setSelectedCategory(category)}
                                                    className="mt-5 w-full rounded-xl bg-green-50 px-4 py-3 text-sm font-bold text-green-700 transition-all hover:bg-green-600 hover:text-white"
                                                >
                                                    View Details
                                                </button>
                                            </div>
                                        </article>
                                    ))}

                                </div>
                            </>
                        )}
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="px-5 pb-20 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-green-700 to-emerald-600 px-6 py-12 sm:px-10 lg:px-14 lg:py-14">
                    <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border-[35px] border-white/10" />

                    <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-2 text-sm font-bold text-green-100">
                                <Sparkles size={17} />
                                MAKE A POSITIVE IMPACT
                            </div>

                            <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-3xl lg:text-4xl">
                                Ready to Make Your Waste Count?
                            </h2>

                            <p className="mt-3 text-sm leading-7 text-green-50/80 sm:text-base">
                                Schedule a collection and become part
                                of a cleaner, more sustainable community.
                            </p>
                        </div>

                        <Link
                            href="/dashboard/request-pickup"
                            className="inline-flex shrink-0 items-center justify-center gap-3 rounded-xl bg-white px-7 py-4 text-sm font-bold text-green-700 shadow-lg transition-all hover:-translate-y-1 hover:bg-green-50"
                        >
                            Request Waste Pickup
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Category Details Modal */}
            {selectedCategory && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelectedCategory(null);
                        }
                    }}
                    onKeyDown={(event) => {
                        if (event.key === "Escape") {
                            setSelectedCategory(null);
                        }
                    }}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="category-modal-title"
                        className="relative my-auto w-full max-w-xl overflow-hidden rounded-3xl bg-white shadow-2xl"
                    >
                        {/* Modal Image */}
                        <div className="relative h-56 bg-green-50 sm:h-64">
                            {selectedCategory.image ? (
                                <Image
                                    src={selectedCategory.image}
                                    alt={selectedCategory.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, 576px"
                                    className="object-cover"
                                />
                            ) : (
                                <div className="flex h-full items-center justify-center">
                                    <Recycle
                                        size={64}
                                        className="text-green-600/50"
                                    />
                                </div>
                            )}

                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                            <button
                                onClick={() => setSelectedCategory(null)}
                                aria-label="Close modal"
                                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-md transition hover:bg-white hover:text-gray-900"
                            >
                                <X size={20} />
                            </button>

                            <div className="absolute bottom-5 left-6">
                                <span className="rounded-full bg-green-500 px-3 py-1.5 text-xs font-bold text-white">
                                    Active Category
                                </span>

                                <h2
                                    id="category-modal-title"
                                    className="mt-3 text-2xl font-extrabold text-white sm:text-3xl"
                                >
                                    {selectedCategory.name}
                                </h2>
                            </div>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 sm:p-8">
                            <div>
                                <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                    <Info
                                        size={17}
                                        className="text-green-600"
                                    />
                                    About This Category
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                    {selectedCategory.description ||
                                        "No additional description is available."}
                                </p>
                            </div>

                            {/* Accepted Waste */}
                            {getAcceptedWaste(selectedCategory).length > 0 && (
                                <div className="mt-7">
                                    <h3 className="flex items-center gap-2 text-sm font-bold text-gray-900">
                                        <Package
                                            size={17}
                                            className="text-green-600"
                                        />
                                        Accepted Waste Examples
                                    </h3>

                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {getAcceptedWaste(selectedCategory).map(
                                            (item, index) => (
                                                <span
                                                    key={`${item}-${index}`}
                                                    className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-2 text-xs font-semibold text-green-800"
                                                >
                                                    <CheckCircle2 size={14} />
                                                    {item}
                                                </span>
                                            )
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Price */}
                            <div className="mt-7 rounded-2xl border border-green-100 bg-green-50/70 p-5">
                                <div className="flex items-center justify-between gap-4">
                                    <div>
                                        <p className="flex items-center gap-2 text-xs font-semibold text-gray-500">
                                            <Banknote size={16} />
                                            Collection Price
                                        </p>

                                        <p className="mt-2 text-2xl font-extrabold text-green-700">
                                            {formatPrice(
                                                selectedCategory.pricePerKg
                                            ) ?? "Contact us"}
                                            {selectedCategory.pricePerKg !==
                                                undefined &&
                                                selectedCategory.pricePerKg !==
                                                null && (
                                                    <span className="ml-1 text-sm font-semibold text-gray-500">
                                                        / kg
                                                    </span>
                                                )}
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-green-600 shadow-sm">
                                        <Recycle size={25} />
                                    </div>
                                </div>
                            </div>

                            {/* Modal Actions */}
                            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
                                <button
                                    onClick={() => setSelectedCategory(null)}
                                    className="flex-1 rounded-xl border border-gray-200 px-5 py-3.5 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
                                >
                                    Close
                                </button>

                                <Link
                                    href="/dashboard/request-pickup"
                                    className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition hover:bg-green-700"
                                >
                                    Request Pickup
                                    <ArrowRight size={17} />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}