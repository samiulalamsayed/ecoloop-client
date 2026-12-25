"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Recycle,
    LoaderCircle,
    Leaf,
    Sparkles,
} from "lucide-react";

interface WasteCategory {
    _id: string;
    name: string;
    description?: string;
    image?: string;
}

export default function CategoriesSection() {
    const [categories, setCategories] = useState<WasteCategory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch("/api/waste-categories");

                if (!response.ok) {
                    throw new Error("Failed to fetch categories");
                }

                const result = await response.json();

                setCategories(
                    Array.isArray(result.data) ? result.data.slice(0, 4) : []
                );
            } catch (error) {
                console.error("Category loading error:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    return (
        <section className="relative overflow-hidden bg-[#f7faf7] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">

            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-green-100/60 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-32 right-0 h-80 w-80 rounded-full bg-emerald-100/50 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">

                {/* Section Heading */}
                <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">

                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-green-700 shadow-sm sm:text-sm">
                            <Sparkles size={15} />
                            Waste Categories
                        </div>

                        <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                            Give Waste a{" "}
                            <span className="text-green-600">
                                New Purpose.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                            Explore the different types of waste we collect.
                            Together, we can make responsible waste management
                            easier and build a cleaner environment.
                        </p>
                    </div>

                    <Link
                        href="/waste-categories"
                        className="group inline-flex w-fit items-center gap-3 rounded-xl border border-green-200 bg-white px-5 py-3.5 text-sm font-bold text-green-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-600 hover:bg-green-600 hover:text-white hover:shadow-lg hover:shadow-green-600/20"
                    >
                        View All Categories
                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="flex min-h-80 items-center justify-center">
                        <div className="flex flex-col items-center gap-4">
                            <LoaderCircle
                                className="animate-spin text-green-600"
                                size={36}
                            />
                            <p className="text-sm font-medium text-gray-500">
                                Loading waste categories...
                            </p>
                        </div>
                    </div>

                ) : categories.length === 0 ? (

                    /* Empty State */
                    <div className="mt-12 rounded-3xl border border-dashed border-green-200 bg-white px-5 py-16 text-center shadow-sm">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                            <Recycle size={32} />
                        </div>

                        <h3 className="mt-5 text-xl font-bold text-gray-900">
                            No Categories Available
                        </h3>

                        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-gray-500">
                            Waste categories will appear here once they
                            become available.
                        </p>
                    </div>

                ) : (

                    /* Category Cards */
                    <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">

                        {categories.map((category, index) => (
                            <Link
                                key={category._id}
                                href="/waste-categories"
                                className="group relative flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl hover:shadow-green-900/10"
                            >
                                {/* Category Image */}
                                <div className="relative aspect-[4/3] overflow-hidden bg-green-50">

                                    {category.image ? (
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                                        />
                                    ) : (
                                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-green-50 to-emerald-100">
                                            <Recycle
                                                size={55}
                                                strokeWidth={1.3}
                                                className="text-green-600/60 transition-transform duration-500 group-hover:scale-110"
                                            />
                                        </div>
                                    )}

                                    {/* Image Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-green-950/40 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-90" />

                                    {/* Category Number */}
                                    <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/40 bg-white/90 text-xs font-extrabold text-green-700 shadow-sm backdrop-blur-sm">
                                        {String(index + 1).padStart(2, "0")}
                                    </div>

                                    {/* Bottom Image Label */}
                                    <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/90 px-3 py-1.5 text-[11px] font-bold text-green-800 shadow-sm backdrop-blur-md">
                                        <Leaf size={13} />
                                        Recyclable Resources
                                    </div>
                                </div>

                                {/* Card Content */}
                                <div className="flex flex-1 flex-col p-5 sm:p-6">

                                    <h3 className="text-lg font-bold text-gray-900 transition-colors duration-300 group-hover:text-green-700 sm:text-xl">
                                        {category.name}
                                    </h3>

                                    <p className="mt-3 line-clamp-3 flex-1 text-sm leading-6 text-gray-500">
                                        {category.description ||
                                            "Discover how this waste category can be collected and managed responsibly."}
                                    </p>

                                    {/* Learn More */}
                                    <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-4">
                                        <span className="text-sm font-bold text-green-700">
                                            Learn More
                                        </span>

                                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50 text-green-700 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-green-600 group-hover:text-white">
                                            <ArrowRight size={17} />
                                        </span>
                                    </div>
                                </div>

                                {/* Bottom Accent */}
                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-green-600 transition-all duration-500 group-hover:w-full" />
                            </Link>
                        ))}

                    </div>
                )}

                {/* Bottom Message */}
                {!loading && categories.length > 0 && (
                    <div className="mt-10 flex flex-col items-center justify-center gap-2 text-center">
                        <div className="flex items-center gap-2 text-sm font-semibold text-green-700">
                            <Recycle size={17} />
                            Waste Less. Recycle More.
                        </div>

                        <p className="text-xs text-gray-500 sm:text-sm">
                            Every small step contributes to a sustainable future.
                        </p>
                    </div>
                )}

            </div>
        </section>
    );
}