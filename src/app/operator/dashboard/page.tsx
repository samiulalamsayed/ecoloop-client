"use client";

import { useEffect, useState } from "react";
import {
    ClipboardList,
    Clock3,
    CalendarCheck,
    CheckCircle2,
    PackageCheck,
    Loader2,
    AlertCircle,
} from "lucide-react";
import {
    ResponsiveContainer,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    PieChart,
    Pie,
    Cell,
} from "recharts";
import { apiRequest } from "@/lib/api";

interface WasteItem {
    categoryName?: string;
    estimatedWeight?: number;
    actualWeight?: number;
}

interface WasteRequest {
    _id: string;
    requestNumber: string;
    status: string;
    items: WasteItem[];
}

interface ApiResponse {
    success: boolean;
    message: string;
    data: WasteRequest[];
}

const COLORS = ["#16a34a", "#0d9488", "#eab308", "#6366f1", "#f97316"];

export default function OperatorDashboardPage() {
    const [requests, setRequests] = useState<WasteRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchRequests() {
            try {
                const response = await apiRequest<ApiResponse>(
                    "/api/operators/my-requests"
                );

                setRequests(response.data || []);
            } catch (err) {
                setError(
                    err instanceof Error
                        ? err.message
                        : "Failed to load dashboard data."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchRequests();
    }, []);

    const totalAssigned = requests.length;

    const newAssigned = requests.filter(
        (request) => request.status === "APPROVED"
    ).length;

    const scheduled = requests.filter(
        (request) => request.status === "SCHEDULED"
    ).length;

    // COLLECTED is transient on the backend: collecting a request
    // immediately advances it to AWAITING_PAYMENT (then PAID, then
    // COMPLETED). Count every post-collection status so the card and
    // chart reflect requests that have actually been collected.
    const collected = requests.filter((request) =>
        ["COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED"].includes(
            request.status
        )
    ).length;

    const completed = requests.filter(
        (request) => request.status === "COMPLETED"
    ).length;

    const totalCollectedWeight = requests
        .filter((request) =>
            ["COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED"].includes(
                request.status
            )
        )
        .reduce(
            (total, request) =>
                total +
                request.items.reduce(
                    (sum, item) => sum + (item.actualWeight || 0),
                    0
                ),
            0
        );

    const categoryMap: Record<string, number> = {};

    requests.forEach((request) => {
        request.items.forEach((item) => {
            const category = item.categoryName || "Unknown Category";
            const weight = item.actualWeight || 0;

            categoryMap[category] = (categoryMap[category] || 0) + weight;
        });
    });

    const categoryData = Object.entries(categoryMap).map(
        ([name, weight]) => ({
            name,
            weight,
        })
    );

    const collectionData = [
        { name: "New Assigned", value: newAssigned },
        { name: "Scheduled", value: scheduled },
        { name: "Collected", value: collected },
        { name: "Completed", value: completed },
    ];

    const stats = [
        {
            title: "Total Assigned Requests",
            value: totalAssigned,
            icon: ClipboardList,
            color: "bg-blue-50 text-blue-600",
        },
        {
            title: "New Assigned Requests",
            value: newAssigned,
            icon: Clock3,
            color: "bg-amber-50 text-amber-600",
        },
        {
            title: "Scheduled Pickups",
            value: scheduled,
            icon: CalendarCheck,
            color: "bg-indigo-50 text-indigo-600",
        },
        {
            title: "Collected Requests",
            value: collected,
            icon: PackageCheck,
            color: "bg-teal-50 text-teal-600",
        },
        {
            title: "Completed Requests",
            value: completed,
            icon: CheckCircle2,
            color: "bg-green-50 text-green-600",
        },
    ];

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <p>{error}</p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <p className="text-sm font-medium text-green-600">
                    Operator Workspace
                </p>
                <h1 className="mt-1 text-2xl font-bold text-gray-900 sm:text-3xl">
                    Dashboard Overview
                </h1>
                <p className="mt-2 text-sm text-gray-500">
                    Monitor your assigned collection requests and recycling activities.
                </p>
            </div>

            {/* Summary Cards */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.title}
                            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm"
                        >
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-gray-500">
                                        {stat.title}
                                    </p>
                                    <h2 className="mt-2 text-3xl font-bold text-gray-900">
                                        {stat.value}
                                    </h2>
                                </div>

                                <div className={`rounded-xl p-3 ${stat.color}`}>
                                    <Icon className="h-6 w-6" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* Total Collected Weight */}
            <section className="rounded-2xl border border-green-200 bg-gradient-to-r from-green-600 to-emerald-500 p-6 text-white shadow-sm">
                <p className="text-sm font-medium text-green-50">
                    Total Collected Waste Weight
                </p>
                <h2 className="mt-2 text-4xl font-bold">
                    {totalCollectedWeight.toFixed(2)}{" "}
                    <span className="text-xl font-medium">KG</span>
                </h2>
                <p className="mt-2 text-sm text-green-50">
                    Total actual waste weight recorded across your assigned collections.
                </p>
            </section>

            {/* Charts */}
            <section className="grid grid-cols-1 gap-6 xl:grid-cols-2">
                {/* Collection Statistics */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Collection Statistics
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Overview of your request statuses.
                    </p>

                    <div className="mt-6 h-72">
                        {totalAssigned === 0 ? (
                            <EmptyChart />
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={collectionData}>
                                    <CartesianGrid
                                        strokeDasharray="3 3"
                                        vertical={false}
                                    />
                                    <XAxis
                                        dataKey="name"
                                        tick={{ fontSize: 11 }}
                                    />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Bar
                                        dataKey="value"
                                        fill="#16a34a"
                                        radius={[6, 6, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                {/* Waste Category Distribution */}
                <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Waste Category Distribution
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                        Actual collected weight by category.
                    </p>

                    <div className="mt-6 h-72">
                        {categoryData.length === 0 ? (
                            <EmptyChart />
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        dataKey="weight"
                                        nameKey="name"
                                        cx="50%"
                                        cy="50%"
                                        outerRadius={95}
                                        innerRadius={55}
                                        paddingAngle={3}
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell
                                                key={entry.name}
                                                fill={COLORS[index % COLORS.length]}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value) => `${value} kg`} />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>

                    <div className="mt-3 flex flex-wrap justify-center gap-3">
                        {categoryData.map((item, index) => (
                            <div
                                key={item.name}
                                className="flex items-center gap-2 text-xs text-gray-600"
                            >
                                <span
                                    className="h-2.5 w-2.5 rounded-full"
                                    style={{
                                        backgroundColor:
                                            COLORS[index % COLORS.length],
                                    }}
                                />
                                {item.name}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

function EmptyChart() {
    return (
        <div className="flex h-full flex-col items-center justify-center text-center">
            <ClipboardList className="mb-3 h-10 w-10 text-gray-300" />
            <p className="font-medium text-gray-500">
                No collection data available
            </p>
            <p className="mt-1 text-sm text-gray-400">
                Chart data will appear when requests are available.
            </p>
        </div>
    );
}