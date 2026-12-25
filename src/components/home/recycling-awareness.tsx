import Link from "next/link";
import {
    ArrowRight,
    Leaf,
    Recycle,
    Sprout,
    CheckCircle2,
} from "lucide-react";

function RecyclingIllustration() {
    return (
        <div className="relative mx-auto w-full max-w-lg">

            {/* Background Glow */}
            <div className="absolute inset-10 rounded-full bg-green-300/20 blur-3xl" />

            <div className="relative flex aspect-square items-center justify-center">

                {/* Outer Circle */}
                <div className="absolute h-[88%] w-[88%] rounded-full border border-dashed border-white/30" />

                {/* Inner Circle */}
                <div className="absolute h-[68%] w-[68%] rounded-full border border-white/20 bg-white/5" />

                {/* Main Recycling Bin Illustration */}
                <div className="relative z-10 flex h-56 w-48 flex-col items-center justify-center sm:h-64 sm:w-56">

                    <svg
                        viewBox="0 0 220 250"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-full w-full drop-shadow-2xl"
                    >
                        {/* Bin Lid */}
                        <path
                            d="M42 65H178L166 83H54L42 65Z"
                            fill="#D1FAE5"
                        />
                        <rect
                            x="84"
                            y="48"
                            width="52"
                            height="12"
                            rx="6"
                            fill="#ECFDF5"
                        />

                        {/* Bin Body */}
                        <path
                            d="M55 88H165L153 207C152 215 146 220 138 220H82C74 220 68 215 67 207L55 88Z"
                            fill="#ECFDF5"
                        />

                        {/* Bin Details */}
                        <path
                            d="M75 105L82 202"
                            stroke="#A7F3D0"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />
                        <path
                            d="M110 105V202"
                            stroke="#A7F3D0"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />
                        <path
                            d="M145 105L138 202"
                            stroke="#A7F3D0"
                            strokeWidth="5"
                            strokeLinecap="round"
                        />

                        {/* Recycling Symbol */}
                        <g transform="translate(75 125) scale(2.9)">
                            <path
                                d="M11 2L14 7H11.5L9.5 10"
                                stroke="#087A55"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M14 7L17 12H12"
                                stroke="#087A55"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M12 12L9 17H4"
                                stroke="#087A55"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M4 17L1.5 12.5L4 8.5"
                                stroke="#087A55"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M1.5 12.5H7"
                                stroke="#087A55"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </g>
                    </svg>
                </div>

                {/* Paper Floating Element */}
                <div className="absolute left-1 top-[23%] flex h-16 w-16 rotate-[-12deg] items-center justify-center rounded-2xl border border-green-100/50 bg-white shadow-xl sm:left-0 sm:h-[72px] sm:w-[72px]">
                    <svg viewBox="0 0 48 48" className="h-9 w-9" fill="none">
                        <path
                            d="M12 5H28L37 14V41H12V5Z"
                            fill="#D1FAE5"
                        />
                        <path
                            d="M28 5V14H37"
                            stroke="#087A55"
                            strokeWidth="2"
                        />
                        <path
                            d="M18 23H31M18 29H31M18 35H27"
                            stroke="#087A55"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>

                {/* Bottle Floating Element */}
                <div className="absolute right-0 top-[28%] flex h-16 w-16 rotate-[12deg] items-center justify-center rounded-2xl border border-green-100/50 bg-green-100 shadow-xl sm:h-[72px] sm:w-[72px]">
                    <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none">
                        <path
                            d="M19 5H29V12L32 17V39H16V17L19 12V5Z"
                            fill="#6EE7B7"
                        />
                        <path
                            d="M19 12H29M16 24H32"
                            stroke="#087A55"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        <path
                            d="M22 5H26"
                            stroke="#087A55"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                    </svg>
                </div>

                {/* Leaf Floating Element */}
                <div className="absolute bottom-[15%] left-[8%] flex h-14 w-14 rotate-[-10deg] items-center justify-center rounded-2xl bg-green-200 text-green-800 shadow-xl sm:h-16 sm:w-16">
                    <Leaf size={30} strokeWidth={1.8} />
                </div>

                {/* Sprout Floating Element */}
                <div className="absolute bottom-[13%] right-[8%] flex h-14 w-14 rotate-[10deg] items-center justify-center rounded-2xl bg-white text-green-700 shadow-xl sm:h-16 sm:w-16">
                    <Sprout size={30} strokeWidth={1.8} />
                </div>

                {/* Small Decorative Dots */}
                <span className="absolute left-[24%] top-[8%] h-3 w-3 rounded-full bg-green-200" />
                <span className="absolute right-[20%] bottom-[8%] h-2.5 w-2.5 rounded-full bg-white/70" />
                <span className="absolute right-[12%] top-[12%] h-2 w-2 rounded-full bg-green-300" />
            </div>

            {/* Bottom Label */}
            <div className="relative mx-auto -mt-2 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-medium text-white backdrop-blur-sm">
                <CheckCircle2 size={17} className="text-green-200" />
                Sort Today. Sustain Tomorrow.
            </div>
        </div>
    );
}

export default function RecyclingAwareness() {
    return (
        <section className="overflow-hidden bg-green-700 px-5 py-16 sm:py-20 lg:px-8">
            <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-16">

                {/* Content */}
                <div>
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-green-50">
                        <Leaf size={16} />
                        Recycling Awareness
                    </span>

                    <h2 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Small Actions.
                        <span className="block text-green-200">
                            Big Environmental Impact.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-xl text-sm leading-8 text-green-50/90 sm:text-base">
                        Every piece of waste we manage responsibly is a step
                        towards a cleaner planet. Separate your waste,
                        recycle reusable materials, and become part of a
                        more sustainable future with EcoLoop.
                    </p>

                    <Link
                        href="/waste-categories"
                        className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-green-700 transition-all duration-300 hover:-translate-y-1 hover:bg-green-50"
                    >
                        Explore Waste Categories
                        <ArrowRight size={18} />
                    </Link>
                </div>

                {/* Custom Recycling Illustration */}
                <RecyclingIllustration />

            </div>
        </section>
    );
}
