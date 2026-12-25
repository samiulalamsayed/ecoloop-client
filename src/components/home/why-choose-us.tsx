"use client";

import {
    Clock,
    ShieldCheck,
    Recycle,
    Wallet,
    Leaf,
    Truck,
    ArrowUpRight,
    Sparkles,
    MapPin,
    CheckCircle2,
} from "lucide-react";

const features = [
    {
        icon: Clock,
        title: "Easy Scheduling",
        description:
            "Schedule waste collection at a time that works for you. Managing your waste has never been easier.",
        artwork: "schedule",
    },
    {
        icon: ShieldCheck,
        title: "Reliable & Trusted Service",
        description:
            "Experience organized collection supported by assigned operators and a transparent service process.",
        artwork: "trust",
    },
    {
        icon: Recycle,
        title: "Responsible Recycling",
        description:
            "We encourage proper waste handling and recycling practices to give reusable materials a new purpose.",
        artwork: "recycling",
    },
    {
        icon: Wallet,
        title: "Transparent Pricing",
        description:
            "Understand collection costs with clear category-based pricing and no unnecessary confusion.",
        artwork: "pricing",
    },
    {
        icon: Leaf,
        title: "A Greener Environment",
        description:
            "Make a meaningful contribution toward cleaner surroundings and more sustainable communities.",
        artwork: "environment",
    },
    {
        icon: Truck,
        title: "Convenient Collection",
        description:
            "Request doorstep waste collection and let our organized collection process make things easier.",
        artwork: "collection",
    },
];

function FeatureArtwork({ type }: { type: string }) {
    return (
        <svg
            viewBox="0 0 320 150"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <defs>
                <linearGradient id={`art-${type}`} x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#E9F8EF" />
                    <stop offset="1" stopColor="#F5FAF6" />
                </linearGradient>
            </defs>

            <rect width="320" height="150" rx="16" fill={`url(#art-${type})`} />

            {type === "schedule" && (
                <>
                    <circle cx="160" cy="75" r="54" fill="#D8F1E0" />
                    <circle cx="160" cy="75" r="40" fill="#C1E8CF" opacity=".7" />

                    <rect x="119" y="36" width="82" height="79" rx="11" fill="white" />
                    <path d="M119 48 Q119 36 131 36 H189 Q201 36 201 48 V55 H119Z" fill="#087A55" />
                    <path d="M139 30 V43 M181 30 V43" stroke="#087A55" strokeWidth="5" strokeLinecap="round" />

                    {Array.from({ length: 9 }).map((_, i) => (
                        <rect
                            key={i}
                            x={133 + (i % 3) * 20}
                            y={65 + Math.floor(i / 3) * 14}
                            width="12"
                            height="9"
                            rx="3"
                            fill={i === 4 ? "#08A94E" : "#DDEFE3"}
                        />
                    ))}

                    <circle cx="225" cy="48" r="18" fill="#08A94E" />
                    <path d="M216 48 L223 55 L235 41" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M55 112 Q78 91 96 112" stroke="#9BD6AF" strokeWidth="3" strokeLinecap="round" />
                    <circle cx="70" cy="96" r="5" fill="#08A94E" />
                    <circle cx="89" cy="105" r="3" fill="#72C58E" />
                </>
            )}

            {type === "trust" && (
                <>
                    <circle cx="160" cy="75" r="53" fill="#D9F1E1" />
                    <path d="M160 27 L211 47 V82 Q207 115 160 133 Q113 115 109 82 V47Z" fill="#B8E6C8" />
                    <path d="M160 39 L198 54 V82 Q194 107 160 122 Q126 107 122 82 V54Z" fill="#087A55" />
                    <path d="M140 77 L154 91 L182 62" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

                    <circle cx="95" cy="51" r="13" fill="white" />
                    <path d="M90 51 L94 55 L101 47" stroke="#08A94E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

                    <circle cx="226" cy="104" r="16" fill="white" />
                    <ShieldCheck x="216" y="94" width="20" height="20" color="#087A55" />
                </>
            )}

            {type === "recycling" && (
                <>
                    <circle cx="160" cy="75" r="53" fill="#D9F1E1" />

                    <path
                        d="M145 43 L161 35 L176 43 L169 47 L182 69 L168 69 L155 48 L148 52Z"
                        fill="#087A55"
                    />
                    <path
                        d="M185 78 L197 91 L189 106 L188 97 L162 98 L169 84 L189 84 L189 78Z"
                        fill="#08A94E"
                    />
                    <path
                        d="M139 107 L123 99 L124 82 L130 89 L143 67 L154 79 L143 98 L151 102Z"
                        fill="#3EAD75"
                    />

                    <circle cx="160" cy="75" r="9" fill="white" />

                    <circle cx="92" cy="61" r="16" fill="white" />
                    <Leaf x="82" y="51" width="20" height="20" color="#08A94E" />

                    <circle cx="228" cy="97" r="18" fill="white" />
                    <Recycle x="216" y="85" width="24" height="24" color="#087A55" />
                </>
            )}

            {type === "pricing" && (
                <>
                    <circle cx="160" cy="75" r="54" fill="#D9F1E1" />

                    <rect x="112" y="40" width="96" height="78" rx="12" fill="white" />
                    <rect x="125" y="53" width="70" height="29" rx="7" fill="#E4F6E9" />

                    <text x="160" y="73" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#087A55">
                        ৳
                    </text>

                    <rect x="126" y="92" width="44" height="5" rx="2.5" fill="#CDE8D5" />
                    <rect x="126" y="103" width="64" height="5" rx="2.5" fill="#CDE8D5" />

                    <circle cx="218" cy="45" r="17" fill="#08A94E" />
                    <CheckCircle2 x="207" y="34" width="22" height="22" color="white" />

                    <path d="M74 113 H94 M84 103 V123" stroke="#8DCDA2" strokeWidth="3" strokeLinecap="round" />
                </>
            )}

            {type === "environment" && (
                <>
                    <circle cx="160" cy="75" r="54" fill="#D9F1E1" />

                    <circle cx="160" cy="75" r="38" fill="#58A9C8" />
                    <path d="M133 56 Q147 42 161 54 L166 68 L151 77 L134 70Z" fill="#08A94E" />
                    <path d="M171 46 L191 59 L184 77 L171 83 L164 69Z" fill="#087A55" />
                    <path d="M168 91 L190 87 L181 105 L164 111 L154 94Z" fill="#08A94E" />

                    <path d="M92 97 Q68 61 90 43 Q123 62 92 97Z" fill="#08A94E" />
                    <path d="M92 97 Q101 65 93 49" stroke="white" strokeWidth="2" />

                    <path d="M227 94 Q249 57 270 78 Q264 108 227 94Z" fill="#3EAD75" />
                    <path d="M227 94 Q250 87 266 81" stroke="white" strokeWidth="2" />

                    <circle cx="225" cy="38" r="4" fill="#08A94E" />
                    <circle cx="105" cy="34" r="3" fill="#72C58E" />
                </>
            )}

            {type === "collection" && (
                <>
                    <circle cx="160" cy="75" r="53" fill="#D9F1E1" />

                    {/* Pickup truck */}
                    <rect x="96" y="66" width="91" height="40" rx="8" fill="#087A55" />
                    <path d="M187 77 H213 L231 96 V106 H187Z" fill="#08A94E" />
                    <path d="M193 83 H207 L219 96 H193Z" fill="#DDF4E5" />

                    <circle cx="122" cy="109" r="11" fill="#334E40" />
                    <circle cx="122" cy="109" r="4" fill="white" />
                    <circle cx="203" cy="109" r="11" fill="#334E40" />
                    <circle cx="203" cy="109" r="4" fill="white" />

                    <rect x="112" y="53" width="44" height="13" rx="5" fill="#3EAD75" />
                    <path d="M124 58 L134 58 M139 58 L149 58" stroke="white" strokeWidth="2" strokeLinecap="round" />

                    <circle cx="245" cy="51" r="15" fill="white" />
                    <MapPin x="235" y="41" width="20" height="20" color="#087A55" />
                </>
            )}
        </svg>
    );
}

export default function WhyChooseUs() {
    return (
        <section className="relative overflow-hidden bg-[#F7FAF7] px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mx-auto max-w-2xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#087A55] shadow-sm sm:text-sm">
                        <Sparkles size={15} />
                        Why Choose EcoLoop
                    </div>

                    <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        Waste Management,
                        <span className="block text-[#087A55]">
                            Made Better.
                        </span>
                    </h2>

                    <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                        We bring convenience, transparency, and
                        responsibility together to make waste
                        collection easier and encourage a cleaner,
                        more sustainable future.
                    </p>
                </div>

                {/* Exactly Six Feature Cards */}
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <article
                                key={feature.title}
                                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg hover:shadow-green-900/5"
                            >
                                {/* Minimal Custom Artwork */}
                                <div className="relative mx-4 mt-4 overflow-hidden rounded-xl">
                                    <FeatureArtwork type={feature.artwork} />
                                </div>

                                {/* Card Content */}
                                <div className="p-6 sm:p-7">
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-[#087A55] transition-all duration-300 group-hover:bg-[#087A55] group-hover:text-white">
                                            <Icon size={23} strokeWidth={1.8} />
                                        </div>

                                        <span className="text-sm font-bold tracking-wider text-gray-200 transition-colors group-hover:text-green-300">
                                            0{index + 1}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 text-lg font-bold text-gray-900 transition-colors group-hover:text-[#087A55] sm:text-xl">
                                        {feature.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-gray-500">
                                        {feature.description}
                                    </p>

                                    <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                                        <span className="text-xs font-semibold text-gray-400 transition-colors group-hover:text-[#087A55]">
                                            The EcoLoop Difference
                                        </span>

                                        <ArrowUpRight
                                            size={18}
                                            className="text-gray-300 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#087A55]"
                                        />
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Bottom Message */}
                <div className="mt-12 flex flex-col items-center text-center">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#087A55]">
                        <Recycle size={18} />
                        Small Actions. Lasting Impact.
                    </div>

                    <p className="mt-2 max-w-lg text-xs leading-6 text-gray-500 sm:text-sm">
                        Together, we can make responsible waste
                        management a part of everyday life.
                    </p>
                </div>
            </div>
        </section>
    );
}