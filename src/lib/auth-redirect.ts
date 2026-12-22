export type UserRole = "admin" | "operator" | "customer";

export function getDashboardPath(role?: string | null) {
    switch (role) {
        case "admin":
            return "/admin/dashboard";

        case "operator":
            return "/operator/dashboard";

        case "customer":
        default:
            return "/dashboard";
    }
}