import { apiRequest } from "@/lib/api";
import type {
    WasteRequest,
    WasteRequestResponse,
} from "@/lib/types";

export interface DashboardStats {
    totalRequests: number;
    pendingRequests: number;
    scheduledPickups: number;
    completedCollections: number;
    totalWasteCollected: number;
    totalAmountPaid: number;
}

export async function getCustomerDashboardData() {
    const response = await apiRequest<WasteRequestResponse>(
        "/api/waste-requests"
    );

    const requests: WasteRequest[] = response.data;

    const stats: DashboardStats = {
        totalRequests: requests.length,

        pendingRequests: requests.filter((request) =>
            ["REQUESTED", "APPROVED"].includes(request.status)
        ).length,

        scheduledPickups: requests.filter(
            (request) => request.status === "SCHEDULED"
        ).length,

        completedCollections: requests.filter(
            (request) => request.status === "COMPLETED"
        ).length,

        totalWasteCollected: requests.reduce(
            (total, request) =>
                total +
                request.items.reduce(
                    (itemTotal, item) =>
                        itemTotal + (item.actualWeight || 0),
                    0
                ),
            0
        ),

        totalAmountPaid: requests
            .filter((request) => request.paymentStatus === "PAID")
            .reduce(
                (total, request) =>
                    total + (request.finalFee || 0),
                0
            ),
    };

    return {
        stats,
        requests,
        recentRequests: requests.slice(0, 5),
    };
}