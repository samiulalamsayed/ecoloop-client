import { NextRequest, NextResponse } from "next/server";

// Server-side only: this fetch runs on the server, so it can call the
// backend directly — no browser/CORS/SameSite restrictions apply. The
// browser's session cookie reaches this proxy because auth requests go
// to this origin (see the /api/* rewrite in next.config.ts), so the
// cookie forwarded below is the first-party client-domain cookie.
const API_URL = (
    process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL
)?.replace(/\/+$/, "");

function getDashboardPath(role?: string) {
    switch (role) {
        case "admin":
            return "/admin/dashboard";

        case "operator":
            return "/operator/dashboard";

        case "customer":
            return "/dashboard";

        default:
            return "/";
    }
}

export async function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const isAuthPage =
        pathname === "/sign-in" ||
        pathname === "/sign-up";

    const isProtectedRoute =
        pathname.startsWith("/dashboard") ||
        pathname.startsWith("/operator/dashboard") ||
        pathname.startsWith("/admin/dashboard");

    if (!isAuthPage && !isProtectedRoute) {
        return NextResponse.next();
    }

    const cookie = request.headers.get("cookie");

    if (!cookie) {
        if (isProtectedRoute) {
            return NextResponse.redirect(
                new URL("/sign-in", request.url)
            );
        }

        return NextResponse.next();
    }

    try {
        const response = await fetch(
            `${API_URL}/api/auth/get-session`,
            {
                headers: {
                    cookie,
                },
                cache: "no-store",
            }
        );

        if (!response.ok) {
            throw new Error("Unable to verify session.");
        }

        const sessionData = await response.json();

        const user = sessionData?.user;
        const role = user?.role as string | undefined;

        if (!user) {
            if (isProtectedRoute) {
                return NextResponse.redirect(
                    new URL("/sign-in", request.url)
                );
            }

            return NextResponse.next();
        }

        const dashboardPath = getDashboardPath(role);

        // Redirect authenticated users from auth pages
        if (isAuthPage) {
            return NextResponse.redirect(
                new URL(dashboardPath, request.url)
            );
        }

        // Role-based dashboard protection
        if (
            pathname.startsWith("/admin/dashboard") &&
            role !== "admin"
        ) {
            return NextResponse.redirect(
                new URL(dashboardPath, request.url)
            );
        }

        if (
            pathname.startsWith("/operator/dashboard") &&
            role !== "operator"
        ) {
            return NextResponse.redirect(
                new URL(dashboardPath, request.url)
            );
        }

        if (
            pathname.startsWith("/dashboard") &&
            role !== "customer"
        ) {
            return NextResponse.redirect(
                new URL(dashboardPath, request.url)
            );
        }

        return NextResponse.next();
    } catch (error) {
        console.error("Proxy authentication error:", error);

        if (isProtectedRoute) {
            return NextResponse.redirect(
                new URL("/sign-in", request.url)
            );
        }

        return NextResponse.next();
    }
}

export const config = {
    matcher: [
        "/sign-in",
        "/sign-up",
        "/dashboard/:path*",
        "/operator/dashboard/:path*",
        "/admin/dashboard/:path*",
    ],
};