"use client";

import { useEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import Link from "next/link";
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Clock3,
    ExternalLink,
    Leaf,
    Play,
    Sprout,
    X,
} from "lucide-react";

/* ==================== ARTICLES DATA ==================== */

const articles = [
    {
        title: "The World's Plastic Pollution Crisis, Explained",
        description:
            "Understand how plastic pollution affects oceans, wildlife and human health.",
        category: "Plastic Pollution",
        source: "National Geographic",
        readTime: "8 min read",
        url: "https://www.nationalgeographic.com/environment/article/plastic-pollution",
        image: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?w=700&q=85",
    },
    {
        title: "Everything You Need to Know About Plastic Pollution",
        description:
            "Explore the scale of plastic waste and why reducing it matters.",
        category: "Environment",
        source: "UNEP",
        readTime: "7 min read",
        url: "https://www.unep.org/en/news-and-stories/story/everything-you-need-know-about-plastic-pollution",
        image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=700&q=85",
    },
    {
        title: "Waste Pollution 101",
        description:
            "Learn about different types of waste and their impact on our planet.",
        category: "Waste Management",
        source: "UNEP",
        readTime: "6 min read",
        url: "https://www.unep.org/interactives/beat-waste-pollution/",
        image: "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=700&q=85",
    },
    {
        title: "Turning Off the Tap: Ending Plastic Pollution",
        description:
            "Discover how reuse, recycling and smarter systems can reduce plastic waste.",
        category: "Solutions",
        source: "UNEP",
        readTime: "10 min read",
        url: "https://www.unep.org/en/publications/report/turning-tap-how-world-can-end-plastic-pollution-and-create-circular-economy",
        image: "https://images.unsplash.com/photo-1604187351574-c75ca79f5807?w=700&q=85",
    },
    {
        title: "Answering 10 Pressing Questions About Plastic Pollution",
        description:
            "Get answers to important questions about plastic and its environmental effects.",
        category: "Plastic Pollution",
        source: "UNEP",
        readTime: "8 min read",
        url: "https://www.unep.org/en/news-and-stories/story/answering-10-pressing-questions-about-plastic-pollution",
        image: "https://images.unsplash.com/photo-1562077981-4d7eafd44932?w=700&q=85",
    },
    {
        title: "How Data Is Helping Cities Counter Plastic Pollution",
        description:
            "See how cities are using data to understand and tackle waste problems.",
        category: "Innovation",
        source: "UNEP",
        readTime: "6 min read",
        url: "https://www.unep.org/en/news-and-stories/story/how-data-helping-cities-counter-plastic-pollution",
        image: "https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=700&q=85",
    },
    {
        title: "Zero Waste 101",
        description:
            "Explore practical ideas for reducing waste and building a sustainable lifestyle.",
        category: "Zero Waste",
        source: "UNEP",
        readTime: "7 min read",
        url: "https://www.unep.org/interactives/zero-waste-101/",
        image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=700&q=85",
    },
    {
        title: "Plastic Pollution",
        description:
            "Understand the global plastic challenge and the solutions being developed.",
        category: "Environment",
        source: "UNEP",
        readTime: "5 min read",
        url: "https://www.unep.org/en/what-we-do/chemicals-and-pollution-action/plastic-pollution",
        image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=700&q=85",
    },
    {
        title: "Trash Academy: Learn About Plastic Pollution",
        description:
            "Explore educational resources about plastic, waste and ocean pollution.",
        category: "Learning",
        source: "5 Gyres",
        readTime: "5 min read",
        url: "https://www.5gyres.org/trash-academy",
        image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=700&q=85",
    },
    {
        title: "The Plastic Path: Learn More About Plastic Waste",
        description:
            "Discover educational resources explaining the journey and impact of plastic.",
        category: "Education",
        source: "NOAA",
        readTime: "6 min read",
        url: "https://oceanservice.noaa.gov/facts/plastics-in-the-ocean.html",
        image: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=700&q=85",
    },
];

/* ==================== VIDEOS DATA ==================== */

const videos = [
    {
        title: "Let's Do Better to Beat Plastic Pollution",
        category: "Plastic Pollution",
        id: "-wp99xFa76U",
    },
    {
        title: "Fighting Plastic Pollution: Time for Change",
        category: "Environment",
        id: "fYzPZtXPSZg",
    },
    {
        title: "The Story of Plastic",
        category: "Plastic Waste",
        id: "iO3SA4YyEYU",
    },
    {
        title: "The Life of a Plastic Bottle",
        category: "Recycling",
        id: "erGnf7ws20E",
    },
    {
        title: "What Really Happens to the Plastic You Throw Away?",
        category: "Waste Management",
        id: "_6xlNyWPpB8",
    },
    {
        title: "Reduce, Reuse and Recycle",
        category: "Recycling",
        id: "OasbYWF4_S8",
    },
    {
        title: "Trash Talk: Impacts of Marine Debris",
        category: "Ocean Protection",
        id: "DtfAhy2lgAA",
    },
    {
        title: "How Plastic Microbeads Are Causing Big Problems",
        category: "Plastic Pollution",
        id: "Bic7QEVRNe4",
    },
    {
        title: "Why I Live a Zero Waste Life",
        category: "Zero Waste",
        id: "pF72px2R3Hg",
    },
    {
        title: "You Can Live Life Without Producing Trash",
        category: "Sustainable Living",
        id: "nYDQcBQUDpw",
    },
];

/* ==================== CARD COMPONENT ==================== */

function NatureCard({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="group h-[370px] w-[290px] flex-none overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[320px]">
            {children}
        </div>
    );
}

/* ==================== SCROLL BUTTONS ==================== */

function ScrollButtons({
    onLeft,
    onRight,
}: {
    onLeft: () => void;
    onRight: () => void;
}) {
    return (
        <div className="flex items-center gap-2">
            <button
                type="button"
                onClick={onLeft}
                aria-label="Scroll left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-green-200 bg-white text-green-800 transition hover:bg-green-50"
            >
                <ArrowLeft size={18} />
            </button>

            <button
                type="button"
                onClick={onRight}
                aria-label="Scroll right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-green-200 bg-white text-green-800 transition hover:bg-green-50"
            >
                <ArrowRight size={18} />
            </button>
        </div>
    );
}

/* ==================== MAIN COMPONENT ==================== */

export default function RecyclingAwareness() {
    const articleRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLDivElement>(null);

    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    /* Horizontal scrolling */
    const scrollRow = (
        ref: RefObject<HTMLDivElement | null>,
        direction: "left" | "right"
    ) => {
        if (!ref.current) return;

        ref.current.scrollBy({
            left: direction === "right" ? 360 : -360,
            behavior: "smooth",
        });
    };

    /* Modal keyboard and background scroll handling */
    useEffect(() => {
        if (!activeVideo) return;

        const previousOverflow = document.body.style.overflow;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setActiveVideo(null);
            }
        };

        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [activeVideo]);

    return (
        <section className="overflow-hidden bg-[#F7FAF7] py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">

                {/* ==================== HEADING ==================== */}

                <div className="mx-auto mb-12 max-w-2xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-800">
                        <Sprout size={16} />
                        Learn. Discover. Make a Difference.
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        Explore Our{" "}
                        <span className="text-green-700">
                            Green World
                        </span>
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                        Discover inspiring environmental stories, learn about
                        sustainability and explore simple ways to protect our planet.
                    </p>
                </div>

                {/* ==================== ARTICLES ==================== */}

                <div className="mb-14">
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-green-700">
                                <BookOpen size={20} />

                                <span className="text-sm font-semibold uppercase tracking-wider">
                                    Read & Discover
                                </span>
                            </div>

                            <h3 className="mt-2 text-xl font-bold text-gray-900 sm:text-2xl">
                                Environmental Insights
                            </h3>
                        </div>

                        <ScrollButtons
                            onLeft={() => scrollRow(articleRef, "left")}
                            onRight={() => scrollRow(articleRef, "right")}
                        />
                    </div>

                    <div
                        ref={articleRef}
                        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-3 pb-5"
                        style={{ scrollbarWidth: "none" }}
                    >
                        {articles.map((article) => (
                            <NatureCard key={article.title}>
                                <div className="flex h-full flex-col">
                                    {/* Article image */}
                                    <div className="relative h-44 flex-none overflow-hidden bg-green-100">
                                        <img
                                            src={article.image}
                                            alt={article.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-green-800 shadow-sm">
                                            {article.category}
                                        </span>

                                        <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-green-700 text-white">
                                            <Leaf size={15} />
                                        </span>
                                    </div>

                                    {/* Article content */}
                                    <div className="flex flex-1 flex-col p-4">
                                        <p className="text-xs font-medium text-green-700">
                                            {article.source}
                                        </p>

                                        <h4 className="mt-2 line-clamp-2 text-base font-bold leading-6 text-gray-900">
                                            {article.title}
                                        </h4>

                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-500">
                                            {article.description}
                                        </p>

                                        <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
                                            <span className="flex items-center gap-1.5 text-xs text-gray-500">
                                                <Clock3 size={13} />
                                                {article.readTime}
                                            </span>

                                            <a
                                                href={article.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 transition hover:text-green-900"
                                            >
                                                Read Article
                                                <ExternalLink size={14} />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </NatureCard>
                        ))}
                    </div>
                </div>

                {/* ==================== VIDEOS ==================== */}

                <div>
                    <div className="mb-6 flex items-center justify-between gap-4">
                        <div>
                            <div className="flex items-center gap-2 text-green-700">
                                <Play size={19} />

                                <span className="text-sm font-semibold uppercase tracking-wider">
                                    Watch & Learn
                                </span>
                            </div>

                            <h3 className="mt-2 text-xl font-bold text-gray-900 sm:text-2xl">
                                Environmental Videos
                            </h3>
                        </div>

                        <ScrollButtons
                            onLeft={() => scrollRow(videoRef, "left")}
                            onRight={() => scrollRow(videoRef, "right")}
                        />
                    </div>

                    <div
                        ref={videoRef}
                        className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth py-3 pb-5"
                        style={{ scrollbarWidth: "none" }}
                    >
                        {videos.map((video) => (
                            <NatureCard key={video.id}>
                                <div className="flex h-full flex-col">
                                    {/* Video thumbnail */}
                                    <div className="relative aspect-video flex-none overflow-hidden bg-gray-900">
                                        <img
                                            src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                                            alt={video.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <button
                                            type="button"
                                            onClick={() => setActiveVideo(video.id)}
                                            aria-label={`Play ${video.title}`}
                                            className="absolute inset-0 flex items-center justify-center bg-black/20 transition hover:bg-black/40"
                                        >
                                            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/70 bg-green-700/90 text-white shadow-2xl transition duration-300 hover:scale-110">
                                                <Play
                                                    size={27}
                                                    fill="currentColor"
                                                />
                                            </span>
                                        </button>
                                    </div>

                                    {/* Video content */}
                                    <div className="flex flex-1 flex-col justify-center px-5 py-5 text-center">
                                        <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-green-700">
                                            {video.category}
                                        </span>

                                        <h4 className="mt-2 line-clamp-2 text-base font-bold leading-6 text-gray-900">
                                            {video.title}
                                        </h4>
                                    </div>
                                </div>
                            </NatureCard>
                        ))}
                    </div>
                </div>
            </div>

            {/* ==================== YOUTUBE VIDEO MODAL ==================== */}

            {activeVideo && (
                <div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm sm:p-6"
                    onClick={() => setActiveVideo(null)}
                >
                    <div
                        className="relative w-full max-w-4xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            type="button"
                            onClick={() => setActiveVideo(null)}
                            aria-label="Close video"
                            className="absolute -top-12 right-0 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition hover:bg-green-700"
                        >
                            <X size={22} />
                        </button>

                        {/* Responsive YouTube player */}
                        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black shadow-2xl">
                            <iframe
                                src={`https://www.youtube.com/embed/${activeVideo}?autoplay=1&rel=0`}
                                title="Environmental Awareness Video"
                                className="h-full w-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            />
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
