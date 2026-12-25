"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Menu,
    X,
    Leaf,
    ChevronDown,
    LayoutDashboard,
    UserRound,
    LogOut,
    Bell,
    CheckCheck,
    LoaderCircle,
    Clock,
    ArrowRight,
    Inbox,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";

const navLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Categories", href: "/waste-categories" },
];

interface Notification {
    _id: string;
    title: string;
    message: string;
    type:
    | "REQUEST"
    | "APPROVAL"
    | "REJECTION"
    | "SCHEDULE"
    | "COLLECTION"
    | "PAYMENT"
    | "RECYCLING";
    link?: string;
    isRead: boolean;
    createdAt: string;
}

interface NotificationResponse {
    success: boolean;
    message: string;
    data: {
        notifications: Notification[];
        unreadCount: number;
    };
}

interface ApiResponse {
    success: boolean;
    message: string;
}

interface UserProfileResponse {
    success: boolean;
    message: string;
    data: {
        name: string;
        email: string;
        image: string;
        phoneNumber: string;
        role: string;
    };
}

function formatNotificationDate(date: string) {
    const notificationDate = new Date(date);

    if (Number.isNaN(notificationDate.getTime())) {
        return "";
    }

    const now = new Date();
    const diff = now.getTime() - notificationDate.getTime();

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return notificationDate.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
}

export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const [isSigningOut, setIsSigningOut] = useState(false);

    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [notificationLoading, setNotificationLoading] = useState(false);
    const [markingAll, setMarkingAll] = useState(false);
    const [processingNotificationId, setProcessingNotificationId] =
        useState<string | null>(null);

    const [profileImage, setProfileImage] = useState("");
    const [profileName, setProfileName] = useState("");

    const router = useRouter();

    const desktopNotificationRef = useRef<HTMLDivElement>(null);
    const mobileNotificationRef = useRef<HTMLDivElement>(null);
    const profileRef = useRef<HTMLDivElement>(null);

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

    // Fetch Notifications
    const fetchNotifications = async (showLoader = false) => {
        if (showLoader) {
            setNotificationLoading(true);
        }

        try {
            const response =
                await apiRequest<NotificationResponse>(
                    "/api/notifications"
                );

            if (response.success) {
                setNotifications(response.data.notifications);
                setUnreadCount(response.data.unreadCount);
            }
        } catch (error) {
            console.error("Failed to load notifications:", error);
        } finally {
            if (showLoader) {
                setNotificationLoading(false);
            }
        }
    };

    // Fetch the latest profile data, including the uploaded profile image.
    useEffect(() => {
        if (!session?.user?.id) {
            setProfileImage("");
            setProfileName("");
            return;
        }

        let isMounted = true;

        const fetchProfile = async () => {
            try {
                const response = await apiRequest<UserProfileResponse>(
                    "/api/users/me"
                );

                if (isMounted && response.success) {
                    setProfileImage(response.data.image || "");
                    setProfileName(response.data.name || "");
                }
            } catch (error) {
                console.error("Failed to load user profile:", error);
            }
        };

        fetchProfile();

        const interval = setInterval(fetchProfile, 30000);
        window.addEventListener("focus", fetchProfile);

        return () => {
            isMounted = false;
            clearInterval(interval);
            window.removeEventListener("focus", fetchProfile);
        };
    }, [session?.user?.id]);

    // Load notifications and periodically refresh
    useEffect(() => {
        if (!session) {
            setNotifications([]);
            setUnreadCount(0);
            return;
        }

        fetchNotifications(true);

        const interval = setInterval(() => {
            fetchNotifications();
        }, 30000);

        return () => clearInterval(interval);
    }, [session?.user?.id]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            const target = event.target as Node;

            const clickedInsideDesktop =
                desktopNotificationRef.current?.contains(target);

            const clickedInsideMobile =
                mobileNotificationRef.current?.contains(target);

            if (!clickedInsideDesktop && !clickedInsideMobile) {
                setIsNotificationOpen(false);
            }

            if (
                profileRef.current &&
                !profileRef.current.contains(target)
            ) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    // Mark Single Notification as Read and Navigate
    const handleNotificationClick = async (
        notification: Notification
    ) => {
        if (processingNotificationId) return;

        try {
            setProcessingNotificationId(notification._id);

            if (!notification.isRead) {
                await apiRequest<ApiResponse>(
                    `/api/notifications/${notification._id}/read`,
                    {
                        method: "PATCH",
                    }
                );

                setNotifications((previous) =>
                    previous.map((item) =>
                        item._id === notification._id
                            ? { ...item, isRead: true }
                            : item
                    )
                );

                setUnreadCount((previous) =>
                    Math.max(0, previous - 1)
                );
            }

            setIsNotificationOpen(false);
            setIsMenuOpen(false);

            if (notification.link) {
                router.push(notification.link);
            }
        } catch (error) {
            console.error(
                "Failed to update notification:",
                error
            );
        } finally {
            setProcessingNotificationId(null);
        }
    };

    // Mark All Notifications as Read
    const handleMarkAllAsRead = async () => {
        if (unreadCount === 0 || markingAll) return;

        try {
            setMarkingAll(true);

            await apiRequest<ApiResponse>(
                "/api/notifications/read-all",
                {
                    method: "PATCH",
                }
            );

            setNotifications((previous) =>
                previous.map((item) => ({
                    ...item,
                    isRead: true,
                }))
            );

            setUnreadCount(0);
        } catch (error) {
            console.error(
                "Failed to mark all notifications as read:",
                error
            );
        } finally {
            setMarkingAll(false);
        }
    };

    // Sign Out
    const handleSignOut = async () => {
        setIsSigningOut(true);

        try {
            await authClient.signOut();

            setIsProfileOpen(false);
            setIsNotificationOpen(false);
            setIsMenuOpen(false);

            router.push("/sign-in");
            router.refresh();
        } catch (error) {
            console.error("Sign out failed:", error);
        } finally {
            setIsSigningOut(false);
        }
    };

    // Notification Dropdown
    const renderNotificationDropdown = () => (
        <div className="absolute right-0 top-full z-50 mt-3 w-[calc(100vw-2rem)] max-w-[390px] overflow-hidden rounded-2xl border border-green-100 bg-white shadow-2xl">

            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-100 bg-white px-4 py-4">
                <div>
                    <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-gray-900">
                            Notifications
                        </h3>

                        {unreadCount > 0 && (
                            <span className="rounded-full bg-green-100 px-2 py-0.5 text-[10px] font-bold text-green-700">
                                {unreadCount > 99
                                    ? "99+"
                                    : unreadCount}{" "}
                                NEW
                            </span>
                        )}
                    </div>

                    <p className="mt-1 text-xs text-gray-500">
                        {unreadCount > 0
                            ? `${unreadCount} unread notifications`
                            : "You're all caught up!"}
                    </p>
                </div>

                {unreadCount > 0 && (
                    <button
                        type="button"
                        onClick={handleMarkAllAsRead}
                        disabled={markingAll}
                        className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-green-700 transition-colors hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {markingAll ? (
                            <LoaderCircle
                                size={14}
                                className="animate-spin"
                            />
                        ) : (
                            <CheckCheck size={15} />
                        )}

                        Mark all read
                    </button>
                )}
            </div>

            {/* Notification List */}
            <div className="max-h-[430px] overflow-y-auto">

                {notificationLoading ? (
                    <div className="flex flex-col items-center justify-center py-14">
                        <LoaderCircle
                            size={26}
                            className="animate-spin text-green-600"
                        />

                        <p className="mt-3 text-xs text-gray-500">
                            Loading notifications...
                        </p>
                    </div>
                ) : notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center px-5 py-14 text-center">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-green-600">
                            <Inbox size={27} />
                        </div>

                        <h4 className="mt-4 text-sm font-semibold text-gray-800">
                            No notifications yet
                        </h4>

                        <p className="mt-1 max-w-[230px] text-xs leading-5 text-gray-500">
                            We'll notify you when there's an update.
                        </p>
                    </div>
                ) : (
                    notifications.map((notification) => (
                        <div
                            key={notification._id}
                            className={`flex gap-3 border-b border-gray-100 px-4 py-4 transition-colors ${!notification.isRead
                                ? "bg-green-50/60"
                                : "bg-white"
                                }`}
                        >
                            {/* Notification Icon */}
                            <div className="relative mt-0.5 shrink-0">
                                <div
                                    className={`flex h-10 w-10 items-center justify-center rounded-full ${notification.isRead
                                        ? "bg-gray-100 text-gray-500"
                                        : "bg-green-100 text-green-700"
                                        }`}
                                >
                                    <Bell size={17} />
                                </div>

                                {!notification.isRead && (
                                    <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-2 border-white bg-green-600" />
                                )}
                            </div>

                            {/* Notification Content */}
                            <div className="min-w-0 flex-1">
                                <h4
                                    className={`text-sm leading-5 ${notification.isRead
                                        ? "font-medium text-gray-700"
                                        : "font-bold text-gray-900"
                                        }`}
                                >
                                    {notification.title}
                                </h4>

                                <p className="mt-1 line-clamp-3 text-xs leading-5 text-gray-500">
                                    {notification.message}
                                </p>

                                {/* Time */}
                                <div className="mt-2 flex items-center gap-1 text-[11px] text-gray-400">
                                    <Clock size={12} />

                                    <span>
                                        {formatNotificationDate(
                                            notification.createdAt
                                        )}
                                    </span>

                                    {!notification.isRead && (
                                        <span className="ml-1 font-semibold text-green-700">
                                            • Unread
                                        </span>
                                    )}
                                </div>

                                {/* View Details Button */}
                                {notification.link && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleNotificationClick(
                                                notification
                                            )
                                        }
                                        disabled={
                                            processingNotificationId !==
                                            null ||
                                            markingAll
                                        }
                                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-green-50 px-3 py-2 text-xs font-bold text-green-700 transition-all hover:bg-green-100 hover:text-green-800 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        {processingNotificationId ===
                                            notification._id ? (
                                            <>
                                                <LoaderCircle
                                                    size={13}
                                                    className="animate-spin"
                                                />
                                                Opening...
                                            </>
                                        ) : (
                                            <>
                                                View Details
                                                <ArrowRight size={14} />
                                            </>
                                        )}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Footer */}
            {notifications.length > 0 && (
                <div className="border-t border-gray-100 bg-gray-50/70 px-4 py-3 text-center">
                    <p className="text-[11px] text-gray-400">
                        Showing your latest notifications
                    </p>
                </div>
            )}
        </div>
    );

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

                            {/* Notifications */}
                            <div
                                ref={desktopNotificationRef}
                                className="relative"
                            >
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsNotificationOpen(
                                            !isNotificationOpen
                                        );
                                        setIsProfileOpen(false);

                                        if (!isNotificationOpen) {
                                            fetchNotifications(true);
                                        }
                                    }}
                                    aria-label={`Notifications${unreadCount > 0
                                        ? `, ${unreadCount} unread`
                                        : ""
                                        }`}
                                    aria-expanded={isNotificationOpen}
                                    className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-green-100 text-gray-600 transition-colors hover:bg-green-50 hover:text-green-700"
                                >
                                    <Bell
                                        size={19}
                                        className={
                                            unreadCount > 0
                                                ? "text-green-700"
                                                : ""
                                        }
                                    />

                                    {/* Unread Count Badge */}
                                    {unreadCount > 0 && (
                                        <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[9px] font-bold text-white">
                                            {unreadCount > 99
                                                ? "99+"
                                                : unreadCount}
                                        </span>
                                    )}

                                    {/* New Notification Indicator */}
                                    {unreadCount > 0 && (
                                        <span className="absolute right-0.5 top-0.5 h-2 w-2 animate-pulse rounded-full bg-red-400" />
                                    )}
                                </button>

                                {isNotificationOpen &&
                                    renderNotificationDropdown()}
                            </div>

                            {/* Profile Dropdown */}
                            <div
                                ref={profileRef}
                                className="relative"
                            >
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsProfileOpen(!isProfileOpen);
                                        setIsNotificationOpen(false);
                                    }}
                                    className="flex items-center gap-2 rounded-lg border border-green-100 px-3 py-2 transition-colors hover:bg-green-50"
                                >
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 text-green-700">
                                        {profileImage ? (
                                            <Image
                                                src={profileImage}
                                                alt="Profile"
                                                width={32}
                                                height={32}
                                                unoptimized
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <UserRound size={17} />
                                        )}
                                    </div>

                                    <span className="max-w-28 truncate text-sm font-semibold text-gray-700">
                                        {profileName || user?.name || "My Account"}
                                    </span>

                                    <ChevronDown
                                        size={16}
                                        className={`text-gray-500 transition-transform ${isProfileOpen
                                            ? "rotate-180"
                                            : ""
                                            }`}
                                    />
                                </button>

                                {isProfileOpen && (
                                    <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
                                        <div className="border-b border-gray-100 px-3 py-3">
                                            <p className="truncate text-sm font-semibold text-gray-800">
                                                {profileName || user?.name}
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

                {/* Mobile Actions: Notifications + Hamburger */}
                <div className="flex items-center gap-2 md:hidden">
                    {session && (
                        <div
                            ref={mobileNotificationRef}
                            className="relative"
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    setIsNotificationOpen(!isNotificationOpen);
                                    setIsProfileOpen(false);

                                    if (!isNotificationOpen) {
                                        fetchNotifications(true);
                                    }
                                }}
                                aria-label={`Notifications${unreadCount > 0
                                    ? `, ${unreadCount} unread`
                                    : ""
                                    }`}
                                aria-expanded={isNotificationOpen}
                                className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-green-100 text-gray-600 transition-colors hover:bg-green-50 hover:text-green-700"
                            >
                                <Bell
                                    size={20}
                                    className={unreadCount > 0 ? "text-green-700" : ""}
                                />

                                {unreadCount > 0 && (
                                    <span className="absolute -right-1 -top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[9px] font-bold text-white">
                                        {unreadCount > 99 ? "99+" : unreadCount}
                                    </span>
                                )}
                            </button>

                            {isNotificationOpen && renderNotificationDropdown()}
                        </div>
                    )}

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => {
                            setIsMenuOpen(!isMenuOpen);
                            setIsNotificationOpen(false);
                        }}
                        className="flex h-10 w-10 items-center justify-center rounded-xl text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700"
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
                    </button>
                </div>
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
                                    <div className="flex items-center gap-3 px-4 py-2">
                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-green-100 text-green-700">
                                            {profileImage ? (
                                                <Image
                                                    src={profileImage}
                                                    alt="Profile"
                                                    width={44}
                                                    height={44}
                                                    unoptimized
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <UserRound size={21} />
                                            )}
                                        </div>

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-gray-800">
                                                {profileName || user?.name}
                                            </p>

                                            <p className="truncate text-xs text-gray-500">
                                                {user?.email}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Dashboard */}
                                    <Link
                                        href={dashboardPath}
                                        onClick={() =>
                                            setIsMenuOpen(false)
                                        }
                                        className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-green-700 transition-colors hover:bg-green-50"
                                    >
                                        <LayoutDashboard size={18} />
                                        Dashboard
                                    </Link>

                                    {/* My Profile */}
                                    <Link
                                        href={profilePath}
                                        onClick={() =>
                                            setIsMenuOpen(false)
                                        }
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
                                        onClick={() =>
                                            setIsMenuOpen(false)
                                        }
                                        className="rounded-lg border border-green-200 px-4 py-3 text-center text-sm font-semibold text-green-800 hover:bg-green-50"
                                    >
                                        Sign In
                                    </Link>

                                    <Link
                                        href="/sign-up"
                                        onClick={() =>
                                            setIsMenuOpen(false)
                                        }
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
