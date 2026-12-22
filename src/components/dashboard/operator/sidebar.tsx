"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { useState } from "react";
import {
    LayoutDashboard,
    ClipboardList,
    Recycle,
    UserRound,
    Leaf,
    Menu,
    X,
} from "lucide-react";

const menuItems = [
    {
        label: "Overview",
        href: "/operator/dashboard",
        icon: LayoutDashboard,
    },
    {
        label: "My Assigned Requests",
        href: "/operator/requests",
        icon: ClipboardList,
    },
    {
        label: "Waste Sorting & Recycling",
        href: "/operator/recycling",
        icon: Recycle,
    },
];

export default function OperatorSidebar() {
    const pathname = usePathname();
    const { data: session } = authClient.useSession();
    const [isOpen, setIsOpen] = useState(false);

    const userName = session?.user?.name || "Operator";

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
                {/* Brand */}
                <div className="border-b border-gray-100 px-6 py-6">
                    <Link
                        href="/operator/dashboard"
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
                                Operator Panel
                            </p>
                        </div>
                    </Link>
                </div>

                {/* Navigation */}
                <nav className="flex-1 space-y-2 px-4 py-6">
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                        Workspace
                    </p>

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        const isActive =
                            item.href === "/operator/dashboard"
                                ? pathname === item.href
                                : pathname === item.href ||
                                pathname.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${isActive
                                    ? "bg-green-50 text-green-700"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-green-700"
                                    }`}
                            >
                                <Icon className="h-5 w-5 shrink-0" />
                                {item.label}
                            </Link>
                        );
                    })}

                    {/* Profile Section */}
                    <Link
                        href="/operator/profile"
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${pathname === "/operator/profile"
                            ? "bg-green-50 text-green-700"
                            : "text-gray-600 hover:bg-gray-50 hover:text-green-700"
                            }`}
                    >
                        <UserRound className="h-5 w-5 shrink-0" />
                        My Profile
                    </Link>
                </nav>

                {/* Operator Info */}
                <div className="border-t border-gray-100 p-4">
                    <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                            <UserRound className="h-5 w-5" />
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-gray-900">
                                {userName}
                            </p>
                            <p className="text-xs text-gray-500">
                                Operator
                            </p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
