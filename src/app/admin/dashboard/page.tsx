"use client";

import { useEffect, useState } from "react";
import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    Legend,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
} from "recharts";

export default function AdminDashboardPage() {

    const [stats, setStats] = useState({
        totalCustomers: 0,
        totalOperators: 0,
        totalRequests: 0,
        pendingRequests: 0,
        scheduledPickups: 0,
        completedRequests: 0,
        totalWasteCollected: 0,
        totalRecycledWaste: 0,
        totalRevenue: 0,
    });

    const [analytics, setAnalytics] = useState<{
        monthlyRequests: any[];
        monthlyRevenue: any[];
        wasteCategoryDistribution: any[];
        recyclingStats: {
            recycledWaste: number;
            nonRecycledWaste: number;
        };
        requestStatusDistribution: {
            _id: string;
            total: number;
        }[];
    }>({
        monthlyRequests: [],
        monthlyRevenue: [],
        wasteCategoryDistribution: [],
        recyclingStats: {
            recycledWaste: 0,
            nonRecycledWaste: 0,
        },
        requestStatusDistribution: [],
    });

    useEffect(() => {
        const fetchDashboardStats = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/admin/dashboard-stats`,
                    {
                        credentials: "include",
                    }
                );

                const result = await response.json();

                if (result.success) {
                    setStats(result.data);
                }
            } catch (error) {
                console.error("Dashboard statistics error:", error);
            }
        };

        fetchDashboardStats();
    }, []);

    useEffect(() => {
        const fetchDashboardAnalytics = async () => {
            try {
                const response = await fetch(
                    `${process.env.NEXT_PUBLIC_API_URL}/api/admin/dashboard-analytics`,
                    {
                        credentials: "include",
                    }
                );

                const result = await response.json();

                if (result.success) {
                    setAnalytics(result.data);
                }
            } catch (error) {
                console.error("Dashboard analytics error:", error);
            }
        };

        fetchDashboardAnalytics();
    }, []);

    const COLORS = [
        "#059669",
        "#0D9488",
        "#F59E0B",
        "#EF4444",
        "#6366F1",
    ];

    const wasteChartData = [
        {
            name: "Recycled",
            value: analytics.recyclingStats.recycledWaste,
        },
        {
            name: "Non-Recycled",
            value: analytics.recyclingStats.nonRecycledWaste,
        },
    ];

    const statusChartData = analytics.requestStatusDistribution.map(
        (item) => ({
            name: item._id.replace(/_/g, " "),
            value: item.total,
        })
    );

    const summaryCards = [
        {
            title: "Total Customers",
            value: stats.totalCustomers.toLocaleString(),
            description: "Registered customers",
            icon: "👥",
        },
        {
            title: "Total Operators",
            value: stats.totalOperators.toLocaleString(),
            description: "Registered operators",
            icon: "🧑‍🔧",
        },
        {
            title: "Total Requests",
            value: stats.totalRequests.toLocaleString(),
            description: "All collection requests",
            icon: "📋",
        },
        {
            title: "Pending Requests",
            value: stats.pendingRequests.toLocaleString(),
            description: "Waiting for approval",
            icon: "⏳",
        },
        {
            title: "Scheduled Pickups",
            value: stats.scheduledPickups.toLocaleString(),
            description: "Upcoming collections",
            icon: "🚚",
        },
        {
            title: "Completed Requests",
            value: stats.completedRequests.toLocaleString(),
            description: "Successfully completed",
            icon: "✅",
        },
        {
            title: "Total Waste Collected",
            value: `${stats.totalWasteCollected.toLocaleString()} kg`,
            description: "Total collected waste",
            icon: "♻️",
        },
        {
            title: "Total Recycled Waste",
            value: `${stats.totalRecycledWaste.toLocaleString()} kg`,
            description: "Successfully recycled",
            icon: "🌱",
        },
        {
            title: "Total Revenue",
            value: `৳${stats.totalRevenue.toLocaleString()}`,
            description: "Total platform revenue",
            icon: "৳",
        },
    ];

    return (
        <div className="w-full">
            <div className="mx-auto max-w-7xl space-y-8">

                {/* Welcome Card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-500 p-6 text-white shadow-lg sm:p-8">
                    <div className="relative z-10 max-w-2xl">
                        <p className="mb-2 text-sm font-medium text-emerald-100">
                            Welcome to EcoLoop Admin Panel
                        </p>

                        <h1 className="text-2xl font-bold sm:text-3xl">
                            Good Morning, Admin! 👋
                        </h1>

                        <p className="mt-3 text-sm leading-relaxed text-emerald-50 sm:text-base">
                            Welcome back! Here's what's happening with your platform today.
                            Keep track of collection activities, manage your team, and help
                            build a cleaner and greener future.
                        </p>

                        <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white/15 px-4 py-2 text-sm font-medium backdrop-blur-sm">
                            🌱 Making the world cleaner, one collection at a time.
                        </div>
                    </div>

                    <div className="pointer-events-none absolute -right-10 -top-16 h-64 w-64 rounded-full border-[30px] border-white/10" />

                    <div className="pointer-events-none absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-white/10 blur-2xl" />

                    <div className="pointer-events-none absolute bottom-6 right-8 hidden text-7xl opacity-20 sm:block">
                        ♻️
                    </div>
                </div>

                {/* Summary Cards */}
                <section>
                    <h2 className="mb-4 text-lg font-semibold text-slate-800">
                        Platform Statistics
                    </h2>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {summaryCards.map((card) => (
                            <div
                                key={card.title}
                                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                            >
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-slate-500">
                                            {card.title}
                                        </p>

                                        <h3 className="mt-3 text-3xl font-bold text-slate-900">
                                            {card.value}
                                        </h3>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">
                                        {card.icon}
                                    </div>
                                </div>

                                <p className="mt-4 text-xs text-slate-400">
                                    {card.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Charts */}
                <section>
                    <h2 className="mb-4 text-lg font-semibold text-slate-800">
                        Analytics & Reports
                    </h2>

                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

                        {/* Monthly Collection Requests */}
                        <div className="mt-5 h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={analytics.monthlyRequests.map((item: any) => ({
                                        month: `${item._id.month}/${item._id.year}`,
                                        requests: item.total,
                                    }))}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Bar
                                        dataKey="requests"
                                        fill="#059669"
                                        radius={[5, 5, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Monthly Revenue */}
                        <div className="mt-5 h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={analytics.monthlyRevenue.map((item: any) => ({
                                        month: `${item._id.month}/${item._id.year}`,
                                        revenue: item.revenue,
                                    }))}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="month" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar
                                        dataKey="revenue"
                                        fill="#0D9488"
                                        radius={[5, 5, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Waste Category Distribution */}
                        <div className="mt-5 h-64">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={analytics.wasteCategoryDistribution.map((item: any) => ({
                                        category: item._id || "Unknown",
                                        weight: item.totalWeight,
                                    }))}
                                >
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="category" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar
                                        dataKey="weight"
                                        fill="#10B981"
                                        radius={[5, 5, 0, 0]}
                                    />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        {/* Recycled vs Non-Recycled */}
                        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                            <h3 className="font-semibold text-slate-800">
                                Recycled vs Non-Recycled Waste
                            </h3>

                            <div className="mt-5 h-64">
                                {wasteChartData.some((item) => item.value > 0) ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={wasteChartData}
                                                dataKey="value"
                                                nameKey="name"
                                                cx="50%"
                                                cy="50%"
                                                outerRadius={85}
                                                label
                                            >
                                                {wasteChartData.map((entry, index) => (
                                                    <Cell
                                                        key={entry.name}
                                                        fill={COLORS[index % COLORS.length]}
                                                    />
                                                ))}
                                            </Pie>

                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                                        No waste collection data available.
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Request Status Distribution */}
                        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                            <h3 className="font-semibold text-slate-800">
                                Collection Request Status Distribution
                            </h3>

                            <div className="mt-5 h-64">
                                {statusChartData.length > 0 ? (
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={statusChartData.filter(
                                                    (item) => item.value > 0
                                                )}
                                                dataKey="value"
                                                nameKey="name"
                                                cx="50%"
                                                cy="50%"
                                                outerRadius={85}
                                                label
                                            >
                                                {statusChartData
                                                    .filter((item) => item.value > 0)
                                                    .map((entry, index) => (
                                                        <Cell
                                                            key={entry.name}
                                                            fill={COLORS[index % COLORS.length]}
                                                        />
                                                    ))}
                                            </Pie>

                                            <Tooltip />
                                            <Legend />
                                        </PieChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <div className="flex h-full items-center justify-center text-sm text-slate-400">
                                        No request data available.
                                    </div>
                                )}
                            </div>
                        </div>

                    </div>
                </section>

            </div>
        </div>
    );
}