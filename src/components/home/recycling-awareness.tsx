import Link from "next/link";
import {
    ArrowRight,
    Leaf,
    Recycle,
    Sprout,
} from "lucide-react";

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
                        className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-green-700 transition-all hover:-translate-y-1 hover:bg-green-50"
                    >
                        Learn About Recycling
                        <ArrowRight size={18} />
                    </Link>
                </div>

                {/* Visual */}
                <div className="relative mx-auto flex w-full max-w-lg items-center justify-center">
                    <div className="relative flex aspect-square w-full max-w-md items-center justify-center rounded-full border border-white/20 bg-white/10 p-8">
                        <div className="flex h-full w-full items-center justify-center rounded-full border border-white/20 bg-white/10">
                            <div className="flex h-36 w-36 items-center justify-center rounded-full bg-green-100 text-green-700 shadow-2xl sm:h-48 sm:w-48">
                                <Recycle
                                    size={100}
                                    strokeWidth={1.3}
                                    className="h-20 w-20 sm:h-28 sm:w-28"
                                />
                            </div>
                        </div>

                        <div className="absolute left-0 top-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-green-700 shadow-xl sm:h-16 sm:w-16">
                            <Leaf size={30} />
                        </div>

                        <div className="absolute bottom-8 right-0 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-200 text-green-800 shadow-xl sm:h-16 sm:w-16">
                            <Sprout size={30} />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}