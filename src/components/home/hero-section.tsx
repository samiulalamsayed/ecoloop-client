"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
    ArrowRight,
    Leaf,
    Recycle,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Sprout,
} from "lucide-react";

const slides = [
    {
        image: "https://storage-wp.thaipost.net/2022/09/ENVICCO-4.jpg",
        title: "Turning Plastic Waste Into New Possibilities",
        description:
            "Dedicated workers sorting and preparing plastic waste for a new life through recycling.",
        label: "THE POWER OF RECYCLING",
    },
    {
        image: "https://cordis.europa.eu/docs/article/images/2024-01/448501.jpg",
        title: "Every Recycled Item Makes a Difference",
        description:
            "Behind every cleaner environment are people working hard to recover valuable resources.",
        label: "PEOPLE BEHIND THE CHANGE",
    },
    {
        image: "https://exposure.accelerator.net/production/photos/ftho3meij5kp53pciqpv85mw1d5y5bhj0bgq/original.jpg%3Bresize%281200%2C_%29.jpeg?auto=webp",
        title: "Building a Cleaner Tomorrow Together",
        description:
            "Responsible waste sorting and collection help create healthier communities.",
        label: "A GREENER COMMUNITY",
    },
    {
        image: "https://www.semana.com/resizer/v2/RWTYJOBL6RECTFFZJQEMNTBWQQ.jpg?auth=594f8715090422eb92c9910b45e2b880f23867a137084bb81673c1b994a3c1fa&height=4005&width=6000",
        title: "Small Actions. Lasting Environmental Impact.",
        description:
            "Waste management professionals play an essential role in protecting our planet.",
        label: "MAKING AN IMPACT",
    },
];

export default function HeroSection() {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    const nextSlide = () => {
        setActiveSlide((prev) => (prev + 1) % slides.length);
    };

    const previousSlide = () => {
        setActiveSlide((prev) =>
            prev === 0 ? slides.length - 1 : prev - 1
        );
    };

    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % slides.length);
        }, 5000);

        return () => clearInterval(interval);
    }, [isPaused]);

    return (
        <section className="relative overflow-hidden bg-[#f6faf6]">
            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-green-200/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-24">

                {/* LEFT CONTENT */}
                <div className="relative z-10">
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-xs font-bold tracking-wide text-green-700 shadow-sm sm:text-sm">
                        <Leaf size={16} />
                        SMART WASTE MANAGEMENT
                    </div>

                    <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl xl:text-7xl">
                        A Cleaner World
                        <span className="mt-2 block text-green-600">
                            Starts With Us.
                        </span>
                    </h1>

                    <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
                        Waste is not just something to throw away.
                        With smarter collection and responsible
                        recycling, we can turn everyday waste into
                        valuable resources and build a cleaner,
                        healthier future for everyone.
                    </p>

                    {/* CTA */}
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Link
                            href="/dashboard/request-pickup"
                            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-xl bg-green-600 px-7 py-4 text-sm font-bold text-white shadow-lg shadow-green-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-green-700"
                        >
                            Request Waste Pickup
                            <ArrowRight
                                size={19}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>

                        <Link
                            href="/services"
                            className="inline-flex min-h-14 items-center justify-center rounded-xl border border-gray-200 bg-white px-7 py-4 text-sm font-bold text-gray-700 transition-all duration-300 hover:border-green-300 hover:bg-green-50 hover:text-green-700"
                        >
                            Explore Services
                        </Link>
                    </div>

                    {/* Benefits */}
                    <div className="mt-9 flex flex-wrap gap-x-6 gap-y-4 border-t border-green-100 pt-7">
                        {[
                            "Easy Scheduling",
                            "Transparent Pricing",
                            "Eco-Friendly",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-center gap-2 text-sm font-medium text-gray-600"
                            >
                                <CheckCircle2
                                    size={17}
                                    className="shrink-0 text-green-600"
                                />
                                {item}
                            </div>
                        ))}
                    </div>

                    {/* Small Mission Note */}
                    <div className="mt-9 flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                            <Sprout size={23} />
                        </div>

                        <p className="text-sm leading-6 text-gray-600">
                            <span className="font-bold text-gray-900">
                                Every action matters.
                            </span>
                            <br />
                            Let's make sustainability a part of everyday life.
                        </p>
                    </div>
                </div>

                {/* RIGHT IMAGE SLIDER */}
                <div
                    className="relative mx-auto w-full max-w-xl lg:max-w-none"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="relative h-[380px] overflow-hidden rounded-3xl bg-green-950 shadow-2xl shadow-green-950/15 sm:h-[480px] lg:h-[560px]">

                        {/* Slides */}
                        {slides.map((slide, index) => (
                            <div
                                key={slide.image}
                                className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${activeSlide === index
                                        ? "z-10 opacity-100"
                                        : "z-0 opacity-0"
                                    }`}
                                aria-hidden={activeSlide !== index}
                            >
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[6000ms]"
                                    style={{
                                        backgroundImage: `url("${slide.image}")`,
                                        transform:
                                            activeSlide === index
                                                ? "scale(1.06)"
                                                : "scale(1)",
                                    }}
                                    role="img"
                                    aria-label={slide.title}
                                />

                                {/* Image Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/10" />

                                {/* Slide Content */}
                                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:p-10">
                                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3 py-2 text-[10px] font-bold tracking-[0.15em] text-white backdrop-blur-md sm:text-xs">
                                        <span className="h-2 w-2 rounded-full bg-green-400" />
                                        {slide.label}
                                    </span>

                                    <h2 className="mt-5 max-w-lg text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                                        {slide.title}
                                    </h2>

                                    <p className="mt-3 max-w-md text-sm leading-6 text-white/80 sm:text-base">
                                        {slide.description}
                                    </p>
                                </div>
                            </div>
                        ))}

                        {/* Top Right Counter */}
                        <div className="absolute right-5 top-5 z-20 rounded-full border border-white/25 bg-black/25 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                            {String(activeSlide + 1).padStart(2, "0")}
                            {" / "}
                            {String(slides.length).padStart(2, "0")}
                        </div>

                        {/* Slider Controls */}
                        <div className="absolute bottom-6 right-5 z-20 flex items-center gap-2 sm:bottom-9 sm:right-9">
                            <button
                                type="button"
                                onClick={previousSlide}
                                aria-label="Previous slide"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-md transition hover:bg-white hover:text-green-700"
                            >
                                <ChevronLeft size={20} />
                            </button>

                            <button
                                type="button"
                                onClick={nextSlide}
                                aria-label="Next slide"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-black/25 text-white backdrop-blur-md transition hover:bg-white hover:text-green-700"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>

                        {/* Slide Indicators */}
                        <div className="absolute bottom-8 left-6 z-20 flex items-center gap-2 sm:bottom-11 sm:left-9">
                            {slides.map((slide, index) => (
                                <button
                                    key={slide.image}
                                    type="button"
                                    onClick={() => setActiveSlide(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                    aria-current={
                                        activeSlide === index
                                            ? "true"
                                            : undefined
                                    }
                                    className={`h-2 rounded-full transition-all duration-300 ${activeSlide === index
                                            ? "w-8 bg-white"
                                            : "w-2 bg-white/50 hover:bg-white/80"
                                        }`}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Decorative Background */}
                    <div className="pointer-events-none absolute -right-4 -top-4 -z-10 h-28 w-28 rounded-full border-[14px] border-green-200/70 sm:-right-6 sm:-top-6 sm:h-36 sm:w-36" />

                    <div className="pointer-events-none absolute -bottom-5 -left-5 -z-10 h-24 w-24 rounded-full bg-emerald-200/60 blur-2xl" />
                </div>
            </div>
        </section>
    );
}