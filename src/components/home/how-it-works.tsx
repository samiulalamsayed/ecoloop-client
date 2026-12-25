"use client";
import { useEffect, useRef, useState } from "react";
import {
    ArrowDown,
    ArrowRight,
    CheckCircle2,
    Recycle,
    Leaf,
    Sparkles,
} from "lucide-react";

const steps = [
    {
        number: "01",
        title: "Create Your Request",
        description:
            "Choose the waste categories you want to recycle, enter estimated quantities, and provide your pickup address and preferred date.",
        label: "YOUR FIRST STEP",
        illustration: "request",
    },
    {
        number: "02",
        title: "Request Gets Reviewed",
        description:
            "Our team reviews your request and arranges an Operator to handle your waste collection.",
        label: "WE REVIEW",
        illustration: "approval",
    },
    {
        number: "03",
        title: "Pickup Is Scheduled",
        description:
            "Once your request is approved, your collection schedule is confirmed so you know when to expect our team.",
        label: "PICKUP CONFIRMATION",
        illustration: "schedule",
    },
    {
        number: "04",
        title: "We Collect Your Waste",
        description:
            "Our collection Operator visits your location, collects your waste, and records the actual quantities.",
        label: "AT YOUR DOORSTEP",
        illustration: "collection",
    },
    {
        number: "05",
        title: "Final Fee Is Calculated",
        description:
            "Your final collection fee is calculated based on the actual amount of waste collected and its applicable price.",
        label: "CLEAR & TRANSPARENT",
        illustration: "calculation",
    },
    {
        number: "06",
        title: "Complete Your Payment",
        description:
            "Review your final collection fee and complete your payment securely through the available payment gateway.",
        label: "SECURE PAYMENT",
        illustration: "payment",
    },
    {
        number: "07",
        title: "Waste Gets Recycled",
        description:
            "Your collected waste moves to responsible processing, where recyclable and non-recyclable materials are handled appropriately.",
        label: "RESPONSIBLE PROCESSING",
        illustration: "recycling",
    },
    {
        number: "08",
        title: "Make a Greener Impact",
        description:
            "Your collection journey is complete. By choosing responsible waste management, you help create a cleaner environment.",
        label: "MISSION COMPLETE",
        illustration: "complete",
    },
];

function Illustration({ type }: { type: string }) {
    return (
        <svg
            viewBox="0 0 480 310"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={`${type} illustration`}
        >
            <defs>
                <linearGradient id={`bg-${type}`} x1="0" y1="0" x2="480" y2="310">
                    <stop stopColor="#E8F8EF" />
                    <stop offset="1" stopColor="#F5FBF6" />
                </linearGradient>
                <linearGradient id={`green-${type}`} x1="0" y1="0" x2="1" y2="1">
                    <stop stopColor="#08A94E" />
                    <stop offset="1" stopColor="#087A55" />
                </linearGradient>
                <filter id={`shadow-${type}`} x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="0" dy="7" stdDeviation="8" floodColor="#14532D" floodOpacity=".12" />
                </filter>
            </defs>

            <rect width="480" height="310" rx="26" fill={`url(#bg-${type})`} />

            {/* Decorative background */}
            <circle cx="410" cy="55" r="32" fill="#C8F1D7" opacity=".65" />
            <circle cx="70" cy="250" r="45" fill="#D5F3DF" opacity=".65" />
            <path d="M0 270 Q120 230 240 270 T480 260 V310 H0Z" fill="#DDF4E5" />

            {type === "request" && (
                <>
                    {/* Person */}
                    <g className="illustration-float">
                        <circle cx="240" cy="85" r="27" fill="#E9B58E" />
                        <path d="M213 81 Q213 43 241 51 Q270 50 268 83 L257 69 Q238 80 216 71Z" fill="#374151" />
                        <path d="M204 119 Q240 100 276 119 L290 208 H190Z" fill="#087A55" />
                        <path d="M204 130 L170 190 M276 130 L309 180" stroke="#E9B58E" strokeWidth="13" strokeLinecap="round" />
                    </g>

                    {/* Sorting bins */}
                    <g filter={`url(#shadow-${type})`}>
                        <rect x="75" y="192" width="75" height="65" rx="9" fill="#0D9B65" />
                        <rect x="165" y="192" width="75" height="65" rx="9" fill="#3987C9" />
                        <rect x="255" y="192" width="75" height="65" rx="9" fill="#E8A13B" />
                        <rect x="70" y="184" width="85" height="13" rx="6" fill="#087A55" />
                        <rect x="160" y="184" width="85" height="13" rx="6" fill="#2563A6" />
                        <rect x="250" y="184" width="85" height="13" rx="6" fill="#D58A27" />
                    </g>

                    <path d="M112 220 L112 244 M202 220 L202 244 M292 220 L292 244" stroke="white" strokeWidth="4" strokeLinecap="round" />
                    <path d="M104 232 L112 220 L120 232 M194 232 L202 220 L210 232 M284 232 L292 220 L300 232" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

                    <circle cx="355" cy="115" r="34" fill="white" filter={`url(#shadow-${type})`} />
                    <Recycle x="330" y="90" width="50" height="50" color="#087A55" strokeWidth="1.7" />
                </>
            )}

            {type === "approval" && (
                <>
                    {/* Request document */}
                    <g filter={`url(#shadow-${type})`}>
                        <rect x="120" y="53" width="190" height="215" rx="17" fill="white" />
                        <rect x="145" y="82" width="95" height="10" rx="5" fill="#D1EBDD" />
                        <rect x="145" y="108" width="140" height="7" rx="3" fill="#E5EEE8" />
                        <rect x="145" y="126" width="120" height="7" rx="3" fill="#E5EEE8" />
                        <rect x="145" y="158" width="140" height="45" rx="9" fill="#E8F8EF" />
                        <rect x="158" y="170" width="75" height="7" rx="3" fill="#A5D9B7" />
                        <rect x="158" y="184" width="105" height="6" rx="3" fill="#C8E9D3" />
                    </g>

                    {/* Approval stamp */}
                    <g className="illustration-pop">
                        <circle cx="310" cy="190" r="48" fill="#D1F5DD" />
                        <circle cx="310" cy="190" r="37" fill="#08A94E" />
                        <path d="M291 190 L304 203 L331 175" stroke="white" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    <circle cx="355" cy="75" r="22" fill="white" />
                    <Sparkles x="340" y="60" width="30" height="30" color="#08A94E" />
                </>
            )}

            {type === "schedule" && (
                <>
                    {/* Calendar */}
                    <g filter={`url(#shadow-${type})`}>
                        <rect x="125" y="60" width="220" height="200" rx="18" fill="white" />
                        <path d="M125 100 H345" stroke="#E4EEE7" strokeWidth="2" />
                        <rect x="125" y="60" width="220" height="44" rx="15" fill="#087A55" />
                        <path d="M175 52 V72 M295 52 V72" stroke="#087A55" strokeWidth="9" strokeLinecap="round" />
                        <text x="235" y="88" textAnchor="middle" fontSize="15" fontWeight="bold" fill="white">PICKUP DAY</text>
                    </g>

                    {Array.from({ length: 12 }).map((_, i) => (
                        <rect
                            key={i}
                            x={151 + (i % 4) * 47}
                            y={119 + Math.floor(i / 4) * 42}
                            width="31"
                            height="28"
                            rx="7"
                            fill={i === 5 ? "#08A94E" : "#EDF6F0"}
                        />
                    ))}

                    <path d="M226 172 L234 180 L249 163" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="355" cy="190" r="34" fill="white" filter={`url(#shadow-${type})`} />
                    <path d="M355 171 V191 L369 200" stroke="#087A55" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="355" cy="190" r="22" stroke="#087A55" strokeWidth="3" />
                </>
            )}

            {type === "collection" && (
                <>
                    {/* Collection operator */}
                    <g className="illustration-float">
                        <circle cx="155" cy="93" r="23" fill="#E9B58E" />
                        <path d="M132 90 Q133 58 158 64 Q179 67 177 91 L165 78 Q146 88 134 80Z" fill="#374151" />
                        <path d="M123 126 Q155 108 187 126 L200 220 H110Z" fill="#087A55" />
                        <path d="M128 143 L94 188 M183 142 L222 185" stroke="#E9B58E" strokeWidth="12" strokeLinecap="round" />
                        <path d="M132 220 L124 268 M178 220 L187 268" stroke="#374151" strokeWidth="16" strokeLinecap="round" />
                    </g>

                    {/* Waste bins */}
                    <g filter={`url(#shadow-${type})`}>
                        <rect x="275" y="158" width="70" height="100" rx="10" fill="#0D9B65" />
                        <rect x="265" y="149" width="90" height="13" rx="6" fill="#087A55" />
                        <path d="M300 192 L310 182 L320 192 M310 182 V224" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                    </g>

                    {/* Truck */}
                    <g>
                        <rect x="350" y="202" width="72" height="37" rx="7" fill="#3987C9" />
                        <path d="M422 213 H440 L455 231 V239 H422Z" fill="#2563A6" />
                        <circle cx="370" cy="242" r="9" fill="#374151" />
                        <circle cx="433" cy="242" r="9" fill="#374151" />
                    </g>
                </>
            )}

            {type === "calculation" && (
                <>
                    {/* Digital scale */}
                    <g filter={`url(#shadow-${type})`}>
                        <rect x="95" y="115" width="160" height="125" rx="20" fill="white" />
                        <rect x="119" y="136" width="112" height="47" rx="10" fill="#E4F8EB" />
                        <text x="175" y="166" textAnchor="middle" fontSize="22" fontWeight="bold" fill="#087A55">12.5 kg</text>
                        <rect x="128" y="199" width="94" height="8" rx="4" fill="#D8EADF" />
                    </g>

                    {/* Calculator */}
                    <g filter={`url(#shadow-${type})`}>
                        <rect x="285" y="75" width="100" height="170" rx="15" fill="#087A55" />
                        <rect x="300" y="92" width="70" height="30" rx="6" fill="#D8F5E1" />
                        <text x="335" y="113" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#087A55">৳ 250</text>
                        {Array.from({ length: 9 }).map((_, i) => (
                            <rect
                                key={i}
                                x={302 + (i % 3) * 23}
                                y={136 + Math.floor(i / 3) * 25}
                                width="15"
                                height="15"
                                rx="4"
                                fill="#D8F5E1"
                                opacity=".9"
                            />
                        ))}
                    </g>

                    <circle cx="390" cy="65" r="25" fill="#D4F3DF" />
                    <CheckCircle2 x="370" y="45" width="40" height="40" color="#08A94E" />
                </>
            )}

            {type === "payment" && (
                <>
                    {/* Phone */}
                    <g filter={`url(#shadow-${type})`}>
                        <rect x="155" y="35" width="145" height="245" rx="24" fill="#273B34" />
                        <rect x="163" y="47" width="129" height="220" rx="17" fill="white" />
                        <rect x="203" y="56" width="49" height="5" rx="3" fill="#D8EADF" />
                    </g>

                    <circle cx="227" cy="105" r="25" fill="#E5F8EC" />
                    <CheckCircle2 x="208" y="86" width="38" height="38" color="#08A94E" />
                    <text x="227" y="149" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#087A55">Payment</text>
                    <text x="227" y="168" textAnchor="middle" fontSize="11" fill="#6B8174">Successful</text>
                    <rect x="183" y="190" width="88" height="28" rx="8" fill="#087A55" />
                    <text x="227" y="208" textAnchor="middle" fontSize="10" fontWeight="bold" fill="white">DONE</text>

                    <circle cx="340" cy="100" r="37" fill="white" filter={`url(#shadow-${type})`} />
                    <path d="M340 80 L360 88 V104 Q357 123 340 132 Q323 123 320 104 V88Z" fill="#D5F5DF" stroke="#08A94E" strokeWidth="2" />
                    <path d="M331 104 L338 111 L350 97" stroke="#087A55" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </>
            )}

            {type === "recycling" && (
                <>
                    {/* Recycling plant */}
                    <g filter={`url(#shadow-${type})`}>
                        <path d="M100 175 L165 130 L165 155 L225 115 L225 160 L280 130 V260 H100Z" fill="#D2ECDD" />
                        <rect x="125" y="185" width="35" height="75" fill="#087A55" />
                        <rect x="180" y="185" width="35" height="75" fill="#3987C9" />
                        <rect x="235" y="185" width="28" height="75" fill="#08A94E" />
                        <rect x="90" y="258" width="205" height="10" rx="5" fill="#087A55" />
                    </g>

                    {/* Recycle symbol */}
                    <g className="illustration-float">
                        <circle cx="350" cy="142" r="63" fill="white" filter={`url(#shadow-${type})`} />
                        <Recycle x="305" y="97" width="90" height="90" color="#08A94E" strokeWidth="1.6" />
                    </g>

                    <path d="M320 235 Q345 210 370 235" stroke="#087A55" strokeWidth="5" strokeLinecap="round" />
                    <path d="M343 226 L350 215 L357 226" stroke="#087A55" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                </>
            )}

            {type === "complete" && (
                <>
                    {/* Earth */}
                    <g className="illustration-float">
                        <circle cx="235" cy="148" r="91" fill="#C9EED5" />
                        <circle cx="235" cy="148" r="77" fill="#3987C9" />
                        <path d="M183 107 Q204 81 224 99 L238 120 L223 143 L194 138Z" fill="#08A94E" />
                        <path d="M250 90 L284 110 L275 140 L254 145 L246 169 L221 158 L226 133Z" fill="#08A94E" />
                        <path d="M263 175 L294 170 L282 205 L253 215 L240 187Z" fill="#08A94E" />
                    </g>

                    {/* Leaves */}
                    <path d="M126 181 Q83 133 105 97 Q153 111 126 181Z" fill="#08A94E" />
                    <path d="M126 181 Q134 135 108 108" stroke="white" strokeWidth="2" />

                    <path d="M348 190 Q386 135 417 163 Q412 210 348 190Z" fill="#0B9660" />
                    <path d="M348 190 Q388 183 411 168" stroke="white" strokeWidth="2" />

                    {/* Completion badge */}
                    <g className="illustration-pop">
                        <circle cx="334" cy="75" r="33" fill="white" filter={`url(#shadow-${type})`} />
                        <CheckCircle2 x="310" y="51" width="48" height="48" color="#08A94E" strokeWidth="2.5" />
                    </g>

                    <Sparkles x="90" y="53" width="29" height="29" color="#08A94E" />
                    <Sparkles x="390" y="92" width="24" height="24" color="#08A94E" />
                </>
            )}
        </svg>
    );
}

export default function HowItWorks() {
    const [visible, setVisible] = useState<number[]>([]);

    useEffect(() => {
        const nodes = document.querySelectorAll("[data-workflow-step]");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const index = Number(
                            (entry.target as HTMLElement).dataset.workflowStep
                        );
                        setVisible((current) =>
                            current.includes(index) ? current : [...current, index]
                        );
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );

        nodes.forEach((node) => observer.observe(node));

        return () => observer.disconnect();
    }, []);

    return (
        <section className="relative overflow-hidden bg-white px-5 py-20 sm:py-24 lg:px-8">
            <style>{`
                @keyframes illustrationFloat {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-7px); }
                }

                @keyframes illustrationPop {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.06); }
                }

                .illustration-float {
                    transform-box: fill-box;
                    transform-origin: center;
                    animation: illustrationFloat 4s ease-in-out infinite;
                }

                .illustration-pop {
                    transform-box: fill-box;
                    transform-origin: center;
                    animation: illustrationPop 3s ease-in-out infinite;
                }

                @media (prefers-reduced-motion: reduce) {
                    .illustration-float,
                    .illustration-pop {
                        animation: none !important;
                    }
                }
            `}</style>

            {/* Background Decorations */}
            <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-emerald-50 blur-3xl" />
            <div className="pointer-events-none absolute -right-40 bottom-20 h-80 w-80 rounded-full bg-green-50 blur-3xl" />

            <div className="relative mx-auto max-w-7xl">
                {/* Heading */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#087A55]">
                        <Recycle size={15} />
                        How It Works
                    </span>

                    <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        Your Waste Journey,{" "}
                        <span className="bg-gradient-to-r from-[#087A55] to-[#08A94E] bg-clip-text text-transparent">
                            Made Simple.
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
                        From your first collection request to responsible
                        recycling, discover how EcoLoop makes waste management
                        easier, smarter, and more convenient.
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative mt-20">
                    {/* Desktop Connecting Line */}
                    <div className="absolute bottom-28 left-1/2 top-20 hidden w-px -translate-x-1/2 bg-gradient-to-b from-emerald-200 via-emerald-400 to-emerald-200 lg:block" />

                    <div className="space-y-20 sm:space-y-24 lg:space-y-28">
                        {steps.map((step, index) => {
                            const reverse = index % 2 !== 0;
                            const isVisible = visible.includes(index);

                            return (
                                <div
                                    key={step.number}
                                    data-workflow-step={index}
                                    className={`relative grid items-center gap-8 transition-all duration-1000 lg:grid-cols-2 lg:gap-20 ${isVisible
                                        ? "translate-y-0 opacity-100"
                                        : "translate-y-10 opacity-0"
                                        }`}
                                >
                                    {/* Illustration */}
                                    <div
                                        className={`relative ${reverse ? "lg:order-2" : "lg:order-1"
                                            }`}
                                    >
                                        <div className="relative mx-auto max-w-[500px]">
                                            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-50 to-green-50 opacity-80 blur-xl" />

                                            <div className="relative overflow-hidden rounded-[1.7rem] border border-emerald-50 bg-[#F2FAF4]">
                                                <Illustration type={step.illustration} />
                                            </div>

                                            {/* Step Number */}
                                            <div className="absolute -left-3 -top-4 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-[#087A55] text-lg font-extrabold text-white shadow-lg sm:-left-5 sm:-top-5 sm:h-16 sm:w-16">
                                                {step.number}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Text */}
                                    <div
                                        className={`relative ${reverse ? "lg:order-1 lg:text-right" : "lg:order-2"
                                            }`}
                                    >
                                        <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#08A94E]">
                                            {step.label}
                                        </span>

                                        <h3 className="mt-3 text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl lg:text-4xl">
                                            {step.title}
                                        </h3>

                                        <p className="mt-5 max-w-lg text-sm leading-8 text-gray-600 sm:text-base lg:leading-8">
                                            {step.description}
                                        </p>

                                        <div
                                            className={`mt-6 flex items-center gap-2 text-sm font-bold text-[#087A55] ${reverse ? "lg:justify-end" : ""
                                                }`}
                                        >
                                            <CheckCircle2 size={17} />
                                            <span>Simple. Convenient. Responsible.</span>
                                        </div>
                                    </div>

                                    {/* Center Timeline Marker */}
                                    <div className="absolute left-1/2 top-1/2 z-10 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-[#08A94E] shadow-[0_0_0_5px_#DDF4E5] lg:block" />

                                    {/* Mobile Connector */}
                                    {index !== steps.length - 1 && (
                                        <div className="absolute -bottom-14 left-1/2 flex -translate-x-1/2 items-center justify-center text-emerald-400 lg:hidden">
                                            <ArrowDown size={25} />
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Bottom Message */}
                <div className="mt-24 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-[#087A55]">
                        <Leaf size={29} />
                    </div>

                    <h3 className="mt-5 text-2xl font-extrabold text-gray-900 sm:text-3xl">
                        Small Actions. A Greener Future.
                    </h3>

                    <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-gray-600">
                        Every responsible choice makes a difference. Join
                        EcoLoop and be a part of a cleaner, healthier,
                        and more sustainable tomorrow.
                    </p>

                    <a
                        href="/dashboard/request-pickup"
                        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#087A55] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#066344] hover:shadow-xl"
                    >
                        Request a Pickup
                        <ArrowRight size={17} />
                    </a>
                </div>
            </div>
        </section>
    );
}