"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";

import WelcomeHeader from "@/components/dashboard/customer/welcome-header";
import StatsCards from "@/components/dashboard/customer/stats-cards";
import QuickActions from "@/components/dashboard/customer/quick-actions";
import RecentRequests from "@/components/dashboard/customer/recent-requests";
import RequestStatusChart from "@/components/dashboard/customer/request-status-chart";

import {
    getCustomerDashboardData,
    type DashboardStats,
} from "@/lib/dashboard";

import type { WasteRequest } from "@/lib/types";

const initialStats: DashboardStats = {
    totalRequests: 0,
    pendingRequests: 0,
    scheduledPickups: 0,
    completedCollections: 0,
    totalWasteCollected: 0,
    totalAmountPaid: 0,
};

export default function CustomerDashboardPage() {
    const [stats, setStats] = useState<DashboardStats>(initialStats);
    const [requests, setRequests] = useState<WasteRequest[]>([]);
    const [recentRequests, setRecentRequests] = useState<WasteRequest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadDashboard() {
            try {
                const dashboardData = await getCustomerDashboardData();

                setStats(dashboardData.stats);
                setRequests(dashboardData.requests);
                setRecentRequests(dashboardData.recentRequests);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to load dashboard data."
                );
            } finally {
                setLoading(false);
            }
        }

        loadDashboard();
    }, []);

    return (
        <main className="min-h-screen bg-[#f5faf5] py-8 sm:py-10 lg:py-12">
            <div className="eco-container space-y-10">

                <WelcomeHeader />

                {loading ? (
                    <section>
                        <div className="mb-5">
                            <h2 className="text-xl font-bold text-gray-900">
                                Overview
                            </h2>

                            <p className="mt-1 text-sm text-gray-500">
                                Loading your recycling activities...
                            </p>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {[1, 2, 3, 4, 5, 6].map((item) => (
                                <div
                                    key={item}
                                    className="h-40 animate-pulse rounded-2xl border border-gray-100 bg-white"
                                />
                            ))}
                        </div>
                    </section>
                ) : (
                    <StatsCards stats={stats} />
                )}

                <QuickActions />

                {!loading && (
                    <RequestStatusChart requests={requests} />
                )}

                {!loading && (
                    <RecentRequests requests={recentRequests} />
                )}

            </div>
        </main>
    );
}