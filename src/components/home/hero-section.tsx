import Link from "next/link";
import {
    ArrowRight,
    Leaf,
    Recycle,
    CheckCircle2,
} from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-[#f5faf5]">
            <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-green-100/70 blur-3xl" />
            <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-emerald-100/60 blur-3xl" />

            <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">

                {/* Hero Content */}
                <div>
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white px-4 py-2 text-sm font-medium text-green-700 shadow-sm">
                        <Leaf size={16} />
                        Building a Greener Tomorrow
                    </div>

                    <h1 className="max-w-xl text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
                        Waste Less.
                        <span className="block text-green-600">
                            Live Greener.
                        </span>
                        <span className="block">
                            Start with EcoLoop.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-lg text-base leading-8 text-gray-600 sm:text-lg">
                        A smarter way to collect, manage, and recycle
                        waste. Schedule doorstep collection and help
                        create a cleaner, healthier environment for
                        everyone.
                    </p>

                    <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                        <Link
                            href="/dashboard/request-pickup"
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-green-600/20 transition-all hover:-translate-y-1 hover:bg-green-700"
                        >
                            Request Waste Pickup
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/services"
                            className="inline-flex items-center justify-center rounded-xl border border-gray-200 bg-white px-7 py-4 text-sm font-semibold text-gray-700 transition-all hover:border-green-300 hover:bg-green-50"
                        >
                            Explore Services
                        </Link>
                    </div>

                    <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-gray-600">
                        {[
                            "Easy Scheduling",
                            "Transparent Pricing",
                            "Eco-Friendly",
                        ].map((item) => (
                            <div key={item} className="flex items-center gap-2">
                                <CheckCircle2
                                    size={17}
                                    className="text-green-600"
                                />
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Hero Visual */}
                <div className="relative mx-auto w-full max-w-lg">
                    <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-green-100 bg-gradient-to-br from-green-100 via-emerald-50 to-green-200 p-8 shadow-2xl shadow-green-900/10 sm:p-12">

                        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full border-[25px] border-white/30" />

                        <div className="relative flex h-full flex-col items-center justify-center">
                            <div className="flex h-40 w-40 items-center justify-center rounded-full bg-white shadow-xl sm:h-52 sm:w-52">
                                <div className="flex h-28 w-28 items-center justify-center rounded-full bg-green-600 text-white sm:h-36 sm:w-36">
                                    <Recycle size={85} strokeWidth={1.4} />
                                </div>
                            </div>

                            <div className="mt-8 text-center">
                                <h2 className="text-2xl font-bold text-green-900 sm:text-3xl">
                                    Make Every Waste Count
                                </h2>

                                <p className="mt-2 text-sm text-green-800/70">
                                    Collect • Sort • Recycle
                                </p>
                            </div>
                        </div>

                        <div className="absolute left-4 top-8 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-lg sm:left-7">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700">
                                <Leaf size={22} />
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Our Mission
                                </p>
                                <p className="text-sm font-bold text-gray-900">
                                    Greener Planet
                                </p>
                            </div>
                        </div>

                        <div className="absolute bottom-8 right-4 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-lg sm:right-7">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                                <Recycle size={22} />
                            </div>

                            <div>
                                <p className="text-xs text-gray-500">
                                    Better Future
                                </p>
                                <p className="text-sm font-bold text-gray-900">
                                    Sustainable Living
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}