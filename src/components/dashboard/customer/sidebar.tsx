"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
    LayoutDashboard,
    PlusCircle,
    ClipboardList,
    CreditCard,
    UserRound,
    Leaf,
    Menu,
    X,
    ChevronRight,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const menuItems = [
    {
        label: "Overview",
        href: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Request Pickup",
        href: "/dashboard/request-pickup",
        icon: PlusCircle,
    },
    {
        label: "My Requests",
        href: "/dashboard/my-requests",
        icon: ClipboardList,
    },
    {
        label: "Payments",
        href: "/dashboard/payments",
        icon: CreditCard,
    },
    {
        label: "My Profile",
        href: "/profile",
        icon: UserRound,
    },
];

export default function CustomerSidebar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const { data: session } = authClient.useSession();

    const userName = session?.user?.name || "Customer";

    const userRole =
        (session?.user as { role?: string } | undefined)?.role || "customer";

    const formattedRole =
        userRole.charAt(0).toUpperCase() + userRole.slice(1);

    const sidebarContent = (
        <div className="flex h-full flex-col bg-white">

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-8">

                <div className="mb-7 px-3">
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-gray-400">
                        Workspace
                    </p>
                    <h2 className="mt-2 text-lg font-bold text-gray-800">
                        Customer Portal
                    </h2>
                    <p className="mt-1 text-xs text-gray-400">
                        Manage your activities
                    </p>
                </div>

                <nav className="space-y-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        const isActive =
                            item.href === "/dashboard"
                                ? pathname === item.href
                                : pathname === item.href ||
                                pathname.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={`group flex items-center justify-between rounded-xl px-3 py-3 transition-all duration-200 ${isActive
                                        ? "bg-green-50 font-semibold text-green-800"
                                        : "text-gray-500 hover:bg-gray-50 hover:text-green-700"
                                    }`}
                            >
                                <span className="flex items-center gap-3">
                                    <span
                                        className={`flex h-10 w-10 items-center justify-center rounded-xl transition ${isActive
                                                ? "bg-green-100 text-green-700"
                                                : "bg-gray-50 text-gray-500 group-hover:bg-green-50 group-hover:text-green-600"
                                            }`}
                                    >
                                        <Icon size={20} />
                                    </span>

                                    <span className="text-sm">
                                        {item.label}
                                    </span>
                                </span>

                                {isActive && (
                                    <ChevronRight
                                        size={18}
                                        className="text-green-600"
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Environmental Message */}
                <div className="mt-10 rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-emerald-50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-green-700 shadow-sm">
                        <Leaf size={21} />
                    </div>

                    <h3 className="mt-4 text-sm font-bold text-green-900">
                        Make an Impact!
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-green-700/80">
                        Every small recycling action helps build a cleaner,
                        greener future.
                    </p>

                    <Link
                        href="/waste-categories"
                        onClick={() => setIsOpen(false)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-green-800 transition-all hover:gap-2"
                    >
                        Explore recycling
                        <ChevronRight size={14} />
                    </Link>
                </div>
            </div>

            {/* User Information */}
            <div className="border-t border-gray-100 p-4">
                <div className="flex items-center gap-3 rounded-xl p-2">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-green-100 bg-green-50 text-lg font-bold text-green-700">
                        {userName.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-gray-800">
                            {userName}
                        </p>

                        <p className="mt-0.5 text-xs font-medium text-green-600">
                            {formattedRole}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Toggle */}
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-5 left-5 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-green-700 text-white shadow-lg shadow-green-900/20 lg:hidden"
                aria-label="Open sidebar"
            >
                <Menu size={23} />
            </button>

            {/* Desktop Sidebar */}
            <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-gray-100 lg:block">
                {sidebarContent}
            </aside>

            {/* Mobile Sidebar */}
            {isOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    <button
                        className="absolute inset-0 bg-gray-950/40 backdrop-blur-[2px]"
                        onClick={() => setIsOpen(false)}
                        aria-label="Close sidebar overlay"
                    />

                    <aside className="relative z-10 h-full w-[min(300px,85vw)] shadow-2xl">
                        {sidebarContent}
                    </aside>

                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute right-4 top-4 z-20 rounded-lg bg-white p-2 text-gray-600 shadow"
                        aria-label="Close sidebar"
                    >
                        <X size={20} />
                    </button>
                </div>
            )}
        </>
    );
}