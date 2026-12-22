"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    Menu,
    X,
    Leaf,
    ChevronDown,
    LayoutDashboard,
    UserRound,
    LogOut,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Categories", href: "/waste-categories" },
];

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isSigningOut, setIsSigningOut] = useState(false);

    const router = useRouter();

    const { data: session, isPending } = authClient.useSession();

    const user = session?.user as
        | {
            id: string;
            name: string;
            email: string;
            role?: string;
        }
        | undefined;

    // Role-based Dashboard Route
    const dashboardPath =
        user?.role === "admin"
            ? "/admin/dashboard"
            : user?.role === "operator"
                ? "/operator/dashboard"
                : "/dashboard";

    // Role-based Profile Route
    const profilePath =
        user?.role === "admin"
            ? "/admin/profile"
            : user?.role === "operator"
                ? "/operator/profile"
                : "/dashboard/profile";

    const handleSignOut = async () => {
        setIsSigningOut(true);

        try {
            await authClient.signOut();

            setIsProfileOpen(false);
            setIsMenuOpen(false);

            router.push("/sign-in");
            router.refresh();
        } catch (error) {
            console.error("Sign out failed:", error);
        } finally {
            setIsSigningOut(false);
        }
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-green-100/80 bg-white/90 backdrop-blur-xl">
            <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">

                {/* Logo */}
                <Link
                    href="/"
                    className="group flex items-center gap-2.5"
                    onClick={() => setIsMenuOpen(false)}
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
                        <Leaf size={23} />
                    </div>

                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-[#183A27]">
                            Eco<span className="text-green-600">Loop</span>
                        </h1>

                        <p className="text-[9px] font-semibold tracking-[0.12em] text-gray-500">
                            SMART WASTE MANAGEMENT
                        </p>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-7 md:flex lg:gap-9">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-gray-600 transition-colors hover:text-green-700"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Desktop Authentication */}
                <div className="hidden items-center gap-3 md:flex">
                    {isPending ? (
                        <div className="h-10 w-28 animate-pulse rounded-lg bg-green-50" />
                    ) : session ? (
                        <>
                            {/* Dashboard */}
                            <Link
                                href={dashboardPath}
                                className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-green-700 transition-colors hover:bg-green-50"
                            >
                                <LayoutDashboard size={17} />
                                Dashboard
                            </Link>

                            {/* Profile Dropdown */}
                            <div className="relative">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setIsProfileOpen(!isProfileOpen)
                                    }
                                    className="flex items-center gap-2 rounded-lg border border-green-100 px-3 py-2 transition-colors hover:bg-green-50"
                                >
                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-700">
                                        <UserRound size={17} />
                                    </div>

                                    <span className="max-w-28 truncate text-sm font-semibold text-gray-700">
                                        {user?.name || "My Account"}
                                    </span>

                                    <ChevronDown
                                        size={16}
                                        className={`text-gray-500 transition-transform ${isProfileOpen ? "rotate-180" : ""
                                            }`}
                                    />
                                </button>

                                {isProfileOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                                        <div className="border-b border-gray-100 px-3 py-3">
                                            <p className="truncate text-sm font-semibold text-gray-800">
                                                {user?.name}
                                            </p>

                                            <p className="truncate text-xs text-gray-500">
                                                {user?.email}
                                            </p>
                                        </div>

                                        {/* My Profile */}
                                        <Link
                                            href={profilePath}
                                            onClick={() =>
                                                setIsProfileOpen(false)
                                            }
                                            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-gray-700 transition-colors hover:bg-green-50"
                                        >
                                            <UserRound size={17} />
                                            My Profile
                                        </Link>

                                        {/* Sign Out */}
                                        <button
                                            type="button"
                                            onClick={handleSignOut}
                                            disabled={isSigningOut}
                                            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                                        >
                                            <LogOut size={17} />
                                            {isSigningOut
                                                ? "Signing Out..."
                                                : "Sign Out"}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/sign-in"
                                className="rounded-lg px-5 py-2.5 text-sm font-semibold text-[#244532] transition-colors hover:bg-green-50"
                            >
                                Sign In
                            </Link>

                            <Link
                                href="/sign-up"
                                className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-green-700"
                            >
                                Sign Up
                            </Link>
                        </>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700 md:hidden"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
                </button>
            </nav>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="border-t border-green-100 bg-white px-5 py-5 shadow-lg md:hidden">
                    <div className="flex flex-col gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="rounded-lg px-4 py-3 text-sm font-medium text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {!isPending && (
                        <div className="mt-4 border-t border-green-100 pt-4">
                            {session ? (
                                <div className="space-y-2">
                                    <div className="px-4 py-2">
                                        <p className="text-sm font-semibold text-gray-800">
                                            {user?.name}
                                        </p>

                                        <p className="text-xs text-gray-500">
                                            {user?.email}
                                        </p>
                                    </div>

                                    {/* Dashboard */}
                                    <Link
                                        href={dashboardPath}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-green-700 transition-colors hover:bg-green-50"
                                    >
                                        <LayoutDashboard size={18} />
                                        Dashboard
                                    </Link>

                                    {/* My Profile */}
                                    <Link
                                        href={profilePath}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-gray-700 hover:bg-green-50"
                                    >
                                        <UserRound size={18} />
                                        My Profile
                                    </Link>

                                    {/* Sign Out */}
                                    <button
                                        type="button"
                                        onClick={handleSignOut}
                                        disabled={isSigningOut}
                                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                                    >
                                        <LogOut size={18} />
                                        {isSigningOut
                                            ? "Signing Out..."
                                            : "Sign Out"}
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-3">
                                    <Link
                                        href="/sign-in"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="rounded-lg border border-green-200 px-4 py-3 text-center text-sm font-semibold text-green-800 hover:bg-green-50"
                                    >
                                        Sign In
                                    </Link>

                                    <Link
                                        href="/sign-up"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="rounded-lg bg-green-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-green-700"
                                    >
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}
