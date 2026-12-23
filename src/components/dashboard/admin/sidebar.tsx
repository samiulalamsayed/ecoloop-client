"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";

import {
    LayoutDashboard,
    Tags,
    Users,
    MapPin,
    ClipboardList,
    UserRound,
    Leaf,
    Menu,
    X,
    ChevronRight,
} from "lucide-react";

const menuItems = [
    {
        label: "Overview",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "Waste Categories",
        href: "/admin/categories",
        icon: Tags,
    },
    {
        label: "Manage Operators",
        href: "/admin/operators",
        icon: Users,
    },
    {
        label: "Collection Areas",
        href: "/admin/areas",
        icon: MapPin,
    },
    {
        label: "Collection Requests",
        href: "/admin/requests",
        icon: ClipboardList,
    },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const { data: session } = authClient.useSession();
    const [isOpen, setIsOpen] = useState(false);

    const userName = session?.user?.name || "Admin";

    const sidebarContent = (
        <div className="flex h-full flex-col bg-white">

            {/* Brand */}
            <div className="border-b border-gray-100 px-6 py-6">
                <Link
                    href="/admin/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3"
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-green-700">
                        <Leaf className="h-6 w-6" />
                    </div>

                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            EcoLoop
                        </h2>
                        <p className="text-xs text-gray-500">
                            Admin Panel
                        </p>
                    </div>
                </Link>
            </div>

            {/* Navigation */}
            <div className="flex-1 overflow-y-auto px-4 py-8">

                <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                    Workspace
                </p>

                <nav className="space-y-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        const isActive =
                            item.href === "/admin/dashboard"
                                ? pathname === item.href
                                : pathname === item.href ||
                                pathname.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={`group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${isActive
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

                                    {item.label}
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
                        Lead the Change!
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-green-700/80">
                        Manage your team and collection activities to build
                        a cleaner, greener future.
                    </p>
                </div>
            </div>

            {/* Admin Information */}
            <div className="border-t border-gray-100 p-4">
                <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                        <UserRound className="h-5 w-5" />
                    </div>

                    <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-gray-900">
                            {userName}
                        </p>

                        <p className="text-xs text-green-600">
                            Administrator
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
                onClick={() => setIsOpen(!isOpen)}
                className="fixed left-4 top-20 z-50 rounded-lg border border-gray-200 bg-white p-2 text-gray-700 shadow-md lg:hidden"
                aria-label="Toggle sidebar"
            >
                {isOpen ? (
                    <X className="h-5 w-5" />
                ) : (
                    <Menu className="h-5 w-5" />
                )}
            </button>

            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-40 flex h-screen w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 lg:sticky lg:top-0 lg:translate-x-0 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {sidebarContent}
            </aside>
        </>
    );
}
