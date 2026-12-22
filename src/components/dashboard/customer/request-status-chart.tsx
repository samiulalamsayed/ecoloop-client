"use client";

import {
    PieChart as RechartsPieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    Tooltip,
} from "recharts";

import { ChartPie } from "lucide-react";

import type { WasteRequest } from "@/lib/types";

interface RequestStatusChartProps {
    requests: WasteRequest[];
}

const statusConfig = [
    {
        status: "REQUESTED",
        label: "Requested",
        color: "#3B82F6",
    },
    {
        status: "APPROVED",
        label: "Approved",
        color: "#6366F1",
    },
    {
        status: "SCHEDULED",
        label: "Scheduled",
        color: "#F59E0B",
    },
    {
        status: "COLLECTED",
        label: "Collected",
        color: "#8B5CF6",
    },
    {
        status: "AWAITING_PAYMENT",
        label: "Awaiting Payment",
        color: "#F97316",
    },
    {
        status: "PAID",
        label: "Paid",
        color: "#10B981",
    },
    {
        status: "COMPLETED",
        label: "Completed",
        color: "#059669",
    },
    {
        status: "REJECTED",
        label: "Rejected",
        color: "#EF4444",
    },
    {
        status: "CANCELLED",
        label: "Cancelled",
        color: "#9CA3AF",
    },
];

export default function RequestStatusChart({
    requests,
}: RequestStatusChartProps) {
    const chartData = statusConfig
        .map((item) => ({
            ...item,
            count: requests.filter(
                (request) => request.status === item.status
            ).length,
        }))
        .filter((item) => item.count > 0);

    const totalRequests = requests.length;

    return (
        <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-5">
                <h2 className="text-lg font-bold text-gray-900">
                    Request Status Overview
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                    Track the current status of your collection requests.
                </p>
            </div>

            {totalRequests === 0 ? (
                <div className="flex min-h-[260px] flex-col items-center justify-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                        <ChartPie size={27} />
                    </div>

                    <p className="mt-4 text-sm font-semibold text-gray-700">
                        No request data available
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                        Your request status chart will appear here.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-2">
                    <div className="relative h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RechartsPieChart>
                                <Pie
                                    data={chartData}
                                    dataKey="count"
                                    nameKey="label"
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={65}
                                    outerRadius={95}
                                    paddingAngle={3}
                                    stroke="none"
                                >
                                    {chartData.map((item) => (
                                        <Cell
                                            key={item.status}
                                            fill={item.color}
                                        />
                                    ))}
                                </Pie>

                                <Tooltip
                                    formatter={(value) => [
                                        `${value} Requests`,
                                        "Total",
                                    ]}
                                />
                            </RechartsPieChart>
                        </ResponsiveContainer>

                        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-gray-900">
                                {totalRequests}
                            </span>

                            <span className="text-xs text-gray-400">
                                Total Requests
                            </span>
                        </div>
                    </div>

                    <div className="space-y-3">
                        {chartData.map((item) => (
                            <div
                                key={item.status}
                                className="flex items-center justify-between gap-3"
                            >
                                <div className="flex items-center gap-2">
                                    <span
                                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                                        style={{
                                            backgroundColor: item.color,
                                        }}
                                    />

                                    <span className="text-sm text-gray-600">
                                        {item.label}
                                    </span>
                                </div>

                                <span className="text-sm font-bold text-gray-800">
                                    {item.count}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </section>
    );
}