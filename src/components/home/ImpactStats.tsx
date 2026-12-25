"use client";

import { useEffect, useRef, useState } from "react";
import {
    Users,
    Recycle,
    Scale,
    Truck,
    ArrowUpRight,
} from "lucide-react";

const statistics = [
    {
        id: 1,
        value: 2500,
        suffix: "+",
        label: "Customers Served",
        description: "People choosing a cleaner way to manage waste.",
        icon: Users,
    },
    {
        id: 2,
        value: 18000,
        suffix: "+ kg",
        label: "Waste Collected",
        description: "Waste collected through our collection service.",
        icon: Truck,
    },
    {
        id: 3,
        value: 12500,
        suffix: "+ kg",
        label: "Waste Recycled",
        description: "Waste given a second life through recycling.",
        icon: Recycle,
    },
    {
        id: 4,
        value: 3200,
        suffix: "+",
        label: "Successful Pickups",
        description: "Collection services successfully completed.",
        icon: Scale,
    },
];

function AnimatedCounter({
    value,
    isVisible,
}: {
    value: number;
    isVisible: boolean;
}) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isVisible) return;

        let start = 0;
        const duration = 1800;
        const startTime = performance.now();

        const updateCounter = (currentTime: number) => {
            const progress = Math.min(
                (currentTime - startTime) / duration,
                1
            );

            const easedProgress = 1 - Math.pow(1 - progress, 3);

            start = Math.floor(value * easedProgress);
            setCount(start);

            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            }
        };

        const animationFrame = requestAnimationFrame(updateCounter);

        return () => cancelAnimationFrame(animationFrame);
    }, [value, isVisible]);

    return <>{count.toLocaleString("en-US")}</>;
}

export default function ImpactStats() {
    const sectionRef = useRef<HTMLElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const element = sectionRef.current;

        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.disconnect();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(element);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-[#F5FAF6] px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
                    <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#087A55]">
                        <span className="h-2 w-2 rounded-full bg-[#08A94E]" />
                        Our Environmental Impact
                    </span>

                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        Our Impact in{" "}
                        <span className="text-[#087A55]">Numbers</span>
                    </h2>

                    <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                        Together, we're making a measurable difference
                        for a cleaner and greener planet.
                    </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {statistics.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.id}
                                className="group relative overflow-hidden rounded-2xl border border-green-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl sm:p-7"
                            >
                                {/* Top Icon */}
                                <div className="mb-8 flex items-center justify-between">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF8EF] text-[#087A55] transition-colors duration-300 group-hover:bg-[#087A55] group-hover:text-white">
                                        <Icon size={23} strokeWidth={1.8} />
                                    </div>

                                    <ArrowUpRight
                                        size={20}
                                        className="text-gray-300 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#08A94E]"
                                    />
                                </div>

                                {/* Number */}
                                <div className="mb-3 flex flex-wrap items-baseline gap-1">
                                    <span className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-[42px]">
                                        <AnimatedCounter
                                            value={stat.value}
                                            isVisible={isVisible}
                                        />
                                    </span>

                                    <span className="text-xl font-bold text-[#08A94E]">
                                        {stat.suffix}
                                    </span>
                                </div>

                                {/* Description */}
                                <h3 className="mb-2 text-base font-bold text-gray-800">
                                    {stat.label}
                                </h3>

                                <p className="text-sm leading-6 text-gray-500">
                                    {stat.description}
                                </p>

                                {/* Bottom Accent */}
                                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#08A94E] transition-all duration-500 group-hover:w-full" />
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Message */}
                <div className="mt-10 text-center sm:mt-12">
                    <p className="text-sm font-medium text-gray-500">
                        Every collection makes a difference.{" "}
                        <span className="font-semibold text-[#087A55]">
                            Every action builds a greener future.
                        </span>
                    </p>
                </div>
            </div>
        </section>
    );
}
