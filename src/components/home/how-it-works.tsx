import {
    UserPlus,
    ClipboardList,
    Truck,
    Recycle,
    ArrowRight,
} from "lucide-react";

const steps = [
    {
        number: "01",
        icon: UserPlus,
        title: "Create an Account",
        description:
            "Register as a customer to access EcoLoop's waste collection services.",
    },
    {
        number: "02",
        icon: ClipboardList,
        title: "Request a Pickup",
        description:
            "Select your waste categories, provide details, and schedule a pickup.",
    },
    {
        number: "03",
        icon: Truck,
        title: "Waste Collection",
        description:
            "Our assigned operator visits your location and collects your waste.",
    },
    {
        number: "04",
        icon: Recycle,
        title: "Recycle & Make Impact",
        description:
            "Your collected waste is processed responsibly to support a greener environment.",
    },
];

export default function HowItWorks() {
    return (
        <section className="bg-white px-5 py-16 sm:py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
                {/* Section Heading */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="text-sm font-bold uppercase tracking-widest text-green-600">
                        How It Works
                    </span>

                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                        Four Simple Steps to a Cleaner Future
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                        Getting started with responsible waste management
                        is easier than you think.
                    </p>
                </div>

                {/* Steps */}
                <div className="relative mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <div
                                key={step.number}
                                className="relative flex flex-col items-center text-center"
                            >
                                {/* Step Icon */}
                                <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-green-100 bg-green-50 text-green-600 shadow-sm">
                                    <Icon size={34} strokeWidth={1.7} />

                                    <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-green-600 text-xs font-bold text-white">
                                        {step.number}
                                    </span>
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-gray-900">
                                    {step.title}
                                </h3>

                                <p className="mt-3 max-w-xs text-sm leading-7 text-gray-600">
                                    {step.description}
                                </p>

                                {/* Arrow between steps */}
                                {index !== steps.length - 1 && (
                                    <ArrowRight
                                        size={22}
                                        className="mt-6 hidden text-green-300 lg:absolute lg:-right-5 lg:top-7 lg:block"
                                    />
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}