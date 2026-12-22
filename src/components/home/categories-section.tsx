"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Recycle, LoaderCircle } from "lucide-react";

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
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/categories`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch categories");
                }

                const result = await response.json();

                setCategories(
                    Array.isArray(result.data) ? result.data : []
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
        <section className="bg-white px-5 py-16 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="max-w-2xl">
                        <span className="text-sm font-bold uppercase tracking-widest text-green-600">
                            Waste Categories
                        </span>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            Explore What We Collect
                        </h2>

                        <p className="mt-4 leading-7 text-gray-600">
                            Discover different waste categories and learn
                            how EcoLoop helps manage and recycle them.
                        </p>
                    </div>

                    <Link
                        href="/waste-categories"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-green-600 transition-colors hover:text-green-700"
                    >
                        View All Categories
                        <ArrowRight size={17} />
                    </Link>
                </div>

                {loading ? (
                    <div className="flex min-h-52 items-center justify-center">
                        <LoaderCircle className="animate-spin text-green-600" size={32} />
                    </div>
                ) : categories.length === 0 ? (
                    <div className="mt-10 rounded-2xl border border-dashed border-gray-200 px-5 py-14 text-center">
                        <Recycle className="mx-auto text-gray-400" size={40} />

                        <h3 className="mt-4 text-lg font-semibold text-gray-800">
                            No Categories Available
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Waste categories will appear here when available.
                        </p>
                    </div>
                ) : (
                    <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {categories.slice(0, 8).map((category) => (
                            <Link
                                key={category._id}
                                href="/waste-categories"
                                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition-all hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="flex aspect-[16/10] items-center justify-center overflow-hidden bg-green-50">
                                    {category.image ? (
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                                        />
                                    ) : (
                                        <Recycle
                                            size={48}
                                            className="text-green-600"
                                        />
                                    )}
                                </div>

                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-green-600">
                                        {category.name}
                                    </h3>

                                    <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600">
                                        {category.description || "Explore this waste category."}
                                    </p>

                                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-green-600">
                                        Learn More
                                        <ArrowRight size={16} />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}