import { apiRequest } from "@/lib/api";
import type {
    WasteRequest,
    WasteRequestResponse,
} from "@/lib/types";

export interface DashboardStats {
    totalRequests: number;
    pendingRequests: number;
    completedRequests: number;
    totalRecycledWaste: number;
}

export async function getCustomerDashboardData() {
    const response = await apiRequest<WasteRequestResponse>(
        "/api/waste-requests"
    );

    const requests: WasteRequest[] = response.data;

    const stats: DashboardStats = {
        totalRequests: requests.length,

        pendingRequests: requests.filter((request) =>
            ["REQUESTED", "APPROVED", "SCHEDULED"].includes(request.status)
        ).length,

        completedRequests: requests.filter(
            (request) => request.status === "COMPLETED"
        ).length,

        totalRecycledWaste: requests
            .filter((request) => request.status === "COMPLETED")
            .reduce(
                (total, request) =>
                    total +
                    request.items.reduce(
                        (itemTotal, item) =>
                            itemTotal + (item.actualWeight || 0),
                        0
                    ),
                0
            ),
    };

    return {
        stats,
        recentRequests: requests.slice(0, 5),
    };
}