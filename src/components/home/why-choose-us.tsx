import {
    Clock,
    ShieldCheck,
    Recycle,
    Wallet,
    Leaf,
    Truck,
} from "lucide-react";

const features = [
    {
        icon: Clock,
        title: "Easy Scheduling",
        description:
            "Schedule waste collection at your preferred date and time without hassle.",
    },
    {
        icon: ShieldCheck,
        title: "Trusted Service",
        description:
            "Get reliable waste collection through our organized and verified operators.",
    },
    {
        icon: Recycle,
        title: "Responsible Recycling",
        description:
            "We encourage proper waste sorting and responsible recycling practices.",
    },
    {
        icon: Wallet,
        title: "Transparent Pricing",
        description:
            "Know your estimated collection cost with clear and transparent pricing.",
    },
    {
        icon: Leaf,
        title: "Greener Environment",
        description:
            "Help reduce environmental pollution through better waste management.",
    },
    {
        icon: Truck,
        title: "Doorstep Collection",
        description:
            "Enjoy convenient waste collection directly from your doorstep.",
    },
];

export default function WhyChooseUs() {
    return (
        <section className="bg-[#f7faf7] px-5 py-16 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-widest text-green-600">
                        Why Choose EcoLoop?
                    </span>

                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Waste Management Made Simple
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                        We make responsible waste collection and recycling
                        easier, more convenient, and more accessible for everyone.
                    </p>
                </div>

                {/* Feature Cards */}
                <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={feature.title}
                                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-8"
                            >
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600 transition-colors group-hover:bg-green-600 group-hover:text-white">
                                    <Icon size={27} strokeWidth={1.8} />
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-gray-900 sm:text-xl">
                                    {feature.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-gray-600">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}