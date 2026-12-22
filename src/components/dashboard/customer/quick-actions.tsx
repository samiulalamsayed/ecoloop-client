import Link from "next/link";
import {
    PlusCircle,
    ClipboardList,
    Recycle,
    ArrowUpRight,
} from "lucide-react";

const actions = [
    {
        title: "Request Waste Pickup",
        description:
            "Schedule a doorstep waste collection at your convenient time.",
        href: "/dashboard/request-pickup",
        icon: PlusCircle,
        iconStyle: "bg-green-50 text-green-600",
    },
    {
        title: "My Collection Requests",
        description:
            "Track your requests and check their current status.",
        href: "/dashboard/my-requests",
        icon: ClipboardList,
        iconStyle: "bg-blue-50 text-blue-600",
    },
    {
        title: "Explore Waste Categories",
        description:
            "Learn about different waste types and recycling services.",
        href: "/waste-categories",
        icon: Recycle,
        iconStyle: "bg-emerald-50 text-emerald-600",
    },
];

export default function QuickActions() {
    return (
        <section>
            <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">
                    Quick Actions
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    What would you like to do today?
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {actions.map((action) => {
                    const Icon = action.icon;

                    return (
                        <Link
                            key={action.title}
                            href={action.href}
                            className="group flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-md"
                        >
                            <div
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${action.iconStyle}`}
                            >
                                <Icon size={23} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="font-bold text-gray-900">
                                        {action.title}
                                    </h3>

                                    <ArrowUpRight
                                        size={18}
                                        className="shrink-0 text-gray-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-green-600"
                                    />
                                </div>

                                <p className="mt-2 text-sm leading-6 text-gray-500">
                                    {action.description}
                                </p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}