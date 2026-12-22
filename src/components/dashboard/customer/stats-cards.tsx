import {
    ClipboardList,
    Clock3,
    CheckCircle2,
    Recycle,
} from "lucide-react";

const stats = [
    {
        title: "Total Requests",
        value: "—",
        description: "All your pickup requests",
        icon: ClipboardList,
        iconStyle: "bg-blue-50 text-blue-600",
    },
    {
        title: "Pending Requests",
        value: "—",
        description: "Requests awaiting collection",
        icon: Clock3,
        iconStyle: "bg-amber-50 text-amber-600",
    },
    {
        title: "Completed Requests",
        value: "—",
        description: "Successfully completed pickups",
        icon: CheckCircle2,
        iconStyle: "bg-green-50 text-green-600",
    },
    {
        title: "Total Recycled Waste",
        value: "—",
        description: "Waste recycled by you",
        icon: Recycle,
        iconStyle: "bg-emerald-50 text-emerald-600",
    },
];

export default function StatsCards() {
    return (
        <section>
            <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">
                    Overview
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    A quick overview of your recycling activities.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconStyle}`}>
                                    <Icon size={22} />
                                </div>
                            </div>

                            <h3 className="mt-5 text-sm font-medium text-gray-500">
                                {stat.title}
                            </h3>

                            <p className="mt-2 text-3xl font-bold text-gray-900">
                                {stat.value}
                            </p>

                            <p className="mt-2 text-xs text-gray-400">
                                {stat.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}