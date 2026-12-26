"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { publicRequest } from "@/lib/api";
import {
    ArrowRight,
    Recycle,
    Leaf,
    CheckCircle2,
    LoaderCircle,
    RefreshCw,
    Sprout,
    HeartHandshake,
    ShieldCheck,
    Globe2,
    PackageCheck,
    HandHeart,
} from "lucide-react";

interface WasteCategory {
    _id: string;
    name: string;
    description?: string;
    image?: string;
    pricePerKg?: number;
    isActive: boolean;
}

interface CategoryApiResponse {
    success: boolean;
    message: string;
    data: WasteCategory[];
}

const commitments = [
    {
        icon: Leaf,
        title: "A Cleaner Environment",
        description:
            "We believe cleaner communities begin with responsible waste management. Every collection is an opportunity to make our surroundings healthier.",
    },
    {
        icon: Recycle,
        title: "Responsible Recycling",
        description:
            "Waste should not always be the end of a product's journey. Recovering and recycling valuable materials helps reduce unnecessary waste.",
    },
    {
        icon: HeartHandshake,
        title: "Community Responsibility",
        description:
            "Building a sustainable future is a shared responsibility. We want to make responsible waste disposal easier for everyone.",
    },
];

const benefits = [
    {
        icon: PackageCheck,
        title: "Organized Collection",
        description:
            "A structured collection platform that helps customers submit and manage their waste pickup requests.",
    },
    {
        icon: ShieldCheck,
        title: "Transparent Pricing",
        description:
            "Collection prices are presented clearly so customers can make informed decisions.",
    },
    {
        icon: Sprout,
        title: "Sustainability Focused",
        description:
            "Encouraging responsible waste disposal and better recycling practices for a greener future.",
    },
];

export default function ServicesPage() {
    const [categories, setCategories] = useState<WasteCategory[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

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

            // Only show the first four active categories.
            setCategories(activeCategories.slice(0, 4));
        } catch (error) {
            console.error("Services categories loading error:", error);

            setError(
                error instanceof Error
                    ? error.message
                    : "Unable to load collection categories."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchCategories();
    }, []);

    const formatPrice = (price?: number) => {
        if (price === undefined || price === null) return null;

        return `৳${Number(price).toLocaleString("en-BD")}`;
    };

    return (
        <main className="min-h-screen bg-white">

            {/* Hero Section */}
            <section className="relative isolate overflow-hidden bg-gradient-to-r from-[#087A55] via-[#07965B] to-[#08A94E]">

                {/* Decorative Background */}
                <div className="pointer-events-none absolute -right-24 -top-40 h-96 w-96 rounded-full border-[45px] border-white/[0.06]" />

                <div className="pointer-events-none absolute -bottom-40 right-1/4 h-80 w-80 rounded-full bg-emerald-300/10 blur-3xl" />

                <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-14 sm:py-16 lg:grid-cols-[1fr_300px] lg:px-8 lg:py-20">

                    {/* Hero Content */}
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-4 py-2 text-xs font-bold tracking-wide text-white backdrop-blur-sm sm:text-sm">
                            <Leaf size={16} />
                            ECOLOOP · OUR SERVICES
                        </div>

                        <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                            Better Waste
                            <span className="block text-[#C5FFD9]">
                                Management.
                            </span>
                            A Greener Tomorrow.
                        </h1>

                        <p className="mt-5 max-w-2xl text-sm leading-8 text-white/85 sm:text-base lg:text-lg">
                            We believe waste management should be
                            simple, responsible, and accessible.
                            EcoLoop brings organized waste collection
                            closer to communities while encouraging
                            a more sustainable way of living.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link
                                href="/dashboard/request-pickup"
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#087A55] shadow-lg transition-all hover:-translate-y-1 hover:bg-green-50"
                            >
                                Request Waste Pickup
                                <ArrowRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="/waste-categories"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                            >
                                Explore Categories
                            </Link>
                        </div>
                    </div>

                    {/* Hero Visual */}
                    <div className="relative hidden h-64 items-center justify-center lg:flex">
                        <div className="absolute h-60 w-60 rounded-full border border-white/20" />

                        <div className="absolute h-48 w-48 rounded-full border border-dashed border-white/30" />

                        <div className="relative flex h-36 w-36 items-center justify-center rounded-[2.5rem] border border-white/25 bg-white/15 text-white shadow-2xl backdrop-blur-md">
                            <Recycle size={78} strokeWidth={1.4} />
                        </div>

                        <div className="absolute right-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#087A55] shadow-xl">
                            <Leaf size={28} />
                        </div>

                        <div className="absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#087A55] shadow-xl">
                            <Sprout size={28} />
                        </div>

                        <div className="absolute bottom-8 right-7 h-3 w-3 rounded-full bg-[#C5FFD9]" />
                        <div className="absolute left-8 top-10 h-2.5 w-2.5 rounded-full bg-white/70" />
                    </div>
                </div>

                <div className="h-1 w-full bg-gradient-to-r from-[#B8FFD0]/20 via-white/40 to-[#B8FFD0]/20" />
            </section>

            {/* Our Commitment */}
            <section className="bg-[#F7FAF7] px-5 py-16 sm:py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    <div className="mx-auto max-w-2xl text-center">
                        <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#087A55]">
                            <HeartHandshake size={18} />
                            Our Commitment
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            More Than Just Waste Collection
                        </h2>

                        <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                            Our goal is to encourage a responsible
                            approach to waste management and contribute
                            to cleaner, healthier communities.
                        </p>
                    </div>

                    <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {commitments.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="group rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-[#087A55] transition-colors group-hover:bg-[#087A55] group-hover:text-white">
                                        <Icon size={27} strokeWidth={1.8} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-500">
                                        {item.description}
                                    </p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Why EcoLoop */}
            <section className="bg-white px-5 py-16 sm:py-20 lg:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">

                    {/* Left Content */}
                    <div>
                        <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#087A55]">
                            <Globe2 size={18} />
                            Why EcoLoop
                        </span>

                        <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl">
                            Making Responsible Waste Management Easier.
                        </h2>

                        <p className="mt-5 text-sm leading-8 text-gray-600 sm:text-base">
                            Managing waste responsibly should not
                            be complicated. EcoLoop provides a
                            platform where customers can explore
                            available collection categories, understand
                            collection prices, and submit pickup requests.
                        </p>

                        <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
                            We aim to connect organized collection
                            with responsible waste handling, helping
                            people make better choices for their
                            surroundings and the environment.
                        </p>

                        <Link
                            href="/waste-categories"
                            className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#087A55] transition-colors hover:text-green-600"
                        >
                            Discover What We Collect
                            <ArrowRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </div>

                    {/* Right Benefits */}
                    <div className="space-y-4">
                        {benefits.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="flex gap-5 rounded-2xl border border-gray-100 bg-[#F7FAF7] p-5 transition-all hover:border-green-200 hover:bg-green-50/50 sm:p-6"
                                >
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#087A55] shadow-sm">
                                        <Icon size={24} />
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-bold text-green-600">
                                                0{index + 1}
                                            </span>

                                            <h3 className="font-bold text-gray-900">
                                                {item.title}
                                            </h3>
                                        </div>

                                        <p className="mt-2 text-sm leading-6 text-gray-500">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Available Collection Categories */}
            <section className="bg-[#F7FAF7] px-5 py-16 sm:py-20 lg:px-8">
                <div className="mx-auto max-w-7xl">

                    {/* Section Heading */}
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#087A55]">
                                <Recycle size={18} />
                                Collection Categories
                            </span>

                            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                                What Can We Collect?
                            </h2>

                            <p className="mt-3 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                                Explore some of our available waste
                                collection categories.
                            </p>
                        </div>

                        <Link
                            href="/waste-categories"
                            className="group inline-flex w-fit items-center gap-2 rounded-xl border border-green-200 bg-white px-5 py-3 text-sm font-bold text-[#087A55] shadow-sm transition-all hover:border-[#087A55] hover:bg-[#087A55] hover:text-white"
                        >
                            View All Categories
                            <ArrowRight
                                size={17}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="flex min-h-64 flex-col items-center justify-center">
                            <LoaderCircle
                                size={36}
                                className="animate-spin text-[#087A55]"
                            />

                            <p className="mt-4 text-sm font-medium text-gray-500">
                                Loading collection categories...
                            </p>
                        </div>
                    )}

                    {/* Error State */}
                    {!loading && error && (
                        <div className="mt-10 rounded-2xl border border-red-100 bg-white px-5 py-12 text-center">
                            <p className="text-sm font-medium text-red-600">
                                {error}
                            </p>

                            <button
                                onClick={fetchCategories}
                                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#087A55] px-5 py-3 text-sm font-bold text-white transition hover:bg-green-700"
                            >
                                <RefreshCw size={16} />
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && categories.length === 0 && (
                        <div className="mt-10 rounded-2xl border border-dashed border-green-200 bg-white px-5 py-14 text-center">
                            <Recycle
                                size={42}
                                className="mx-auto text-green-600/60"
                            />

                            <h3 className="mt-4 text-lg font-bold text-gray-900">
                                No Collection Categories Available
                            </h3>

                            <p className="mt-2 text-sm text-gray-500">
                                Available collection categories will
                                appear here when published.
                            </p>
                        </div>
                    )}

                    {/* Category Cards */}
                    {!loading && !error && categories.length > 0 && (
                        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

                            {categories.map((category) => (
                                <article
                                    key={category._id}
                                    className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg"
                                >
                                    {/* Image */}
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
                                                <Recycle
                                                    size={48}
                                                    className="text-green-600/50"
                                                />
                                            </div>
                                        )}

                                        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-[#087A55] shadow-sm">
                                            <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-green-500" />
                                            Available
                                        </span>
                                    </div>

                                    {/* Content */}
                                    <div className="flex flex-1 flex-col p-5">
                                        <h3 className="text-lg font-bold text-gray-900 transition-colors group-hover:text-[#087A55]">
                                            {category.name}
                                        </h3>

                                        <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-gray-500">
                                            {category.description ||
                                                "Responsible collection of this waste category."}
                                        </p>

                                        <div className="mt-5 border-t border-gray-100 pt-4">
                                            <p className="text-xs font-medium text-gray-400">
                                                Collection Price
                                            </p>

                                            <p className="mt-1 text-lg font-bold text-[#087A55]">
                                                {formatPrice(category.pricePerKg) ??
                                                    "Contact us"}

                                                {category.pricePerKg !== undefined &&
                                                    category.pricePerKg !== null && (
                                                        <span className="ml-1 text-xs font-medium text-gray-400">
                                                            / kg
                                                        </span>
                                                    )}
                                            </p>
                                        </div>

                                        <Link
                                            href="/waste-categories"
                                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-green-50 px-4 py-3 text-sm font-bold text-[#087A55] transition-all hover:bg-[#087A55] hover:text-white"
                                        >
                                            Explore Category
                                            <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </article>
                            ))}
                        </div>
                    )}

                    {/* View All Categories */}
                    {!loading && !error && categories.length > 0 && (
                        <div className="mt-9 text-center">
                            <Link
                                href="/waste-categories"
                                className="inline-flex items-center gap-2 text-sm font-bold text-[#087A55] transition hover:text-green-600"
                            >
                                Explore All Waste Categories
                                <ArrowRight size={17} />
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* Final CTA */}
            <section className="bg-white px-5 py-16 sm:py-20 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-[#087A55] to-[#08A94E] px-6 py-12 sm:px-10 lg:px-14 lg:py-14">

                    <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border-[35px] border-white/10" />

                    <div className="relative flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
                        <div className="max-w-2xl">
                            <div className="flex items-center gap-2 text-sm font-bold text-green-100">
                                <HandHeart size={18} />
                                BE PART OF THE CHANGE
                            </div>

                            <h2 className="mt-4 text-2xl font-extrabold leading-tight text-white sm:text-3xl lg:text-4xl">
                                A Greener Future Starts With Small Actions.
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-green-50/85 sm:text-base">
                                Make responsible waste disposal part
                                of your everyday life. Start with your
                                next collection request.
                            </p>
                        </div>

                        <Link
                            href="/dashboard/request-pickup"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#087A55] shadow-lg transition-all hover:-translate-y-1 hover:bg-green-50"
                        >
                            Request Waste Pickup
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}