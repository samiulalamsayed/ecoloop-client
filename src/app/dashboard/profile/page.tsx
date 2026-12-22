"use client";

import { authClient } from "@/lib/auth-client";
import {
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    Loader2,
    Leaf,
} from "lucide-react";

export default function ProfilePage() {
    const { data: session, isPending } = authClient.useSession();

    if (isPending) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </main>
        );
    }

    if (!session?.user) {
        return (
            <main className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-4">
                <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
                    <UserRound className="mx-auto mb-3 h-10 w-10 text-gray-400" />
                    <h2 className="text-xl font-semibold text-gray-900">
                        Profile Unavailable
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Please sign in to view your profile.
                    </p>
                </div>
            </main>
        );
    }

    const user = session.user;

    const role = (user as typeof user & { role?: string }).role ?? "customer";
    const phoneNumber =
        (user as typeof user & { phoneNumber?: string }).phoneNumber;

    const formattedRole = role.charAt(0).toUpperCase() + role.slice(1);

    return (
        <main className="min-h-[70vh] bg-gray-50 px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl">
                <div className="mb-8">
                    <p className="text-sm font-medium text-green-600">
                        Account Settings
                    </p>
                    <h1 className="mt-1 text-3xl font-bold text-gray-900">
                        My Profile
                    </h1>
                    <p className="mt-2 text-gray-500">
                        View your personal information and account details.
                    </p>
                </div>

                <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-8 sm:px-8">
                        <div className="flex flex-col items-center gap-4 sm:flex-row">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-white/30 bg-white text-green-700">
                                <UserRound className="h-10 w-10" />
                            </div>

                            <div className="text-center text-white sm:text-left">
                                <h2 className="text-2xl font-bold">
                                    {user.name || "EcoLoop User"}
                                </h2>
                                <p className="mt-1 text-sm text-green-50">
                                    {user.email}
                                </p>
                                <span className="mt-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                                    {formattedRole}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 sm:p-8">
                        <h3 className="mb-6 text-lg font-semibold text-gray-900">
                            Personal Information
                        </h3>

                        <div className="grid gap-5 sm:grid-cols-2">
                            <ProfileField
                                icon={<UserRound className="h-5 w-5" />}
                                label="Full Name"
                                value={user.name || "Not provided"}
                            />

                            <ProfileField
                                icon={<Mail className="h-5 w-5" />}
                                label="Email Address"
                                value={user.email || "Not provided"}
                            />

                            <ProfileField
                                icon={<Phone className="h-5 w-5" />}
                                label="Phone Number"
                                value={phoneNumber || "Not provided"}
                            />

                            <ProfileField
                                icon={<ShieldCheck className="h-5 w-5" />}
                                label="Account Role"
                                value={formattedRole}
                            />
                        </div>
                    </div>

                    <div className="border-t border-gray-100 bg-green-50/60 px-6 py-5 sm:px-8">
                        <div className="flex items-center gap-3">
                            <Leaf className="h-6 w-6 shrink-0 text-green-600" />
                            <p className="text-sm text-gray-600">
                                Thank you for being part of EcoLoop and helping
                                build a cleaner, greener future.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

function ProfileField({
    icon,
    label,
    value,
}: {
    icon: React.ReactNode;
    label: string;
    value: string;
}) {
    return (
        <div className="rounded-xl border border-gray-200 p-4">
            <div className="mb-3 flex items-center gap-2 text-green-600">
                {icon}
                <span className="text-sm font-medium text-gray-500">
                    {label}
                </span>
            </div>

            <p className="break-words font-semibold text-gray-900">
                {value}
            </p>
        </div>
    );
}