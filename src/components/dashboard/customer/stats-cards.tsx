"use client";

import {
    ClipboardList,
    Clock3,
    CalendarCheck,
    CheckCircle2,
    Scale,
    Wallet,
} from "lucide-react";

import type { DashboardStats } from "@/lib/dashboard";

interface StatsCardsProps {
    stats: DashboardStats;
}

export default function StatsCards({ stats }: StatsCardsProps) {
    const cards = [
        {
            title: "Total Requests",
            value: stats.totalRequests.toLocaleString(),
            description: "All your collection requests",
            icon: ClipboardList,
            iconStyle: "bg-blue-50 text-blue-600",
        },
        {
            title: "Pending Requests",
            value: stats.pendingRequests.toLocaleString(),
            description: "Awaiting approval or collection",
            icon: Clock3,
            iconStyle: "bg-amber-50 text-amber-600",
        },
        {
            title: "Scheduled Pickups",
            value: stats.scheduledPickups.toLocaleString(),
            description: "Pickups scheduled for collection",
            icon: CalendarCheck,
            iconStyle: "bg-indigo-50 text-indigo-600",
        },
        {
            title: "Completed Collections",
            value: stats.completedCollections.toLocaleString(),
            description: "Successfully completed collections",
            icon: CheckCircle2,
            iconStyle: "bg-green-50 text-green-600",
        },
        {
            title: "Total Waste Collected",
            value: `${stats.totalWasteCollected.toFixed(2)} kg`,
            description: "Total actual collected weight",
            icon: Scale,
            iconStyle: "bg-emerald-50 text-emerald-600",
        },
        {
            title: "Total Amount Paid",
            value: `৳${stats.totalAmountPaid.toLocaleString()}`,
            description: "Total verified payments",
            icon: Wallet,
            iconStyle: "bg-purple-50 text-purple-600",
        },
    ];

    return (
        <section>
            <div className="mb-5">
                <h2 className="text-xl font-bold text-gray-900">
                    Overview
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    A quick overview of your waste collection activities.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {cards.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                        >
                            <div className="flex items-center justify-between">
                                <div
                                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconStyle}`}
                                >
                                    <Icon size={22} />
                                </div>
                            </div>

                            <h3 className="mt-5 text-sm font-medium text-gray-500">
                                {stat.title}
                            </h3>

                            <p className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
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