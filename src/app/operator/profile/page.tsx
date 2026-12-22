"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { toast } from "sonner";
import {
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    Save,
    Loader2,
} from "lucide-react";

export default function OperatorProfilePage() {
    const { data: session, isPending } = authClient.useSession();

    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [initialized, setInitialized] = useState(false);
    const [saving, setSaving] = useState(false);

    if (session?.user && !initialized) {
        setName(session.user.name || "");
        setPhoneNumber(
            (session.user as typeof session.user & {
                phoneNumber?: string;
            }).phoneNumber || ""
        );
        setInitialized(true);
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Name is required.");
            return;
        }

        if (phoneNumber && !/^01[3-9]\d{8}$/.test(phoneNumber)) {
            toast.error("Please enter a valid Bangladeshi phone number.");
            return;
        }

        setSaving(true);

        try {
            const result = await authClient.updateUser({
                name: name.trim(),
                phoneNumber: phoneNumber.trim(),
            });

            if (result.error) {
                throw new Error(result.error.message);
            }

            toast.success("Profile updated successfully!");
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to update profile."
            );
        } finally {
            setSaving(false);
        }
    }

    if (isPending) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="animate-spin text-green-600" size={32} />
            </div>
        );
    }

    if (!session?.user) {
        return null;
    }

    return (
        <div className="mx-auto max-w-4xl space-y-7">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                    My Profile
                </h1>
                <p className="mt-1 text-sm text-gray-500">
                    View and update your personal information.
                </p>
            </div>

            <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-8">
                    <div className="flex items-center gap-4">
                        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-white">
                            <UserRound size={32} />
                        </div>

                        <div>
                            <h2 className="text-xl font-bold text-white">
                                {session.user.name}
                            </h2>
                            <p className="mt-1 text-sm text-green-50">
                                Operator Account
                            </p>
                        </div>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-8">
                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Full Name
                        </label>

                        <div className="relative">
                            <UserRound
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="email"
                                value={session.user.email}
                                readOnly
                                className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm text-gray-500 outline-none"
                            />
                        </div>

                        <p className="mt-1 text-xs text-gray-400">
                            Email address cannot be changed.
                        </p>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Phone Number
                        </label>

                        <div className="relative">
                            <Phone
                                size={18}
                                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                            />
                            <input
                                type="tel"
                                value={phoneNumber}
                                onChange={(e) =>
                                    setPhoneNumber(e.target.value)
                                }
                                maxLength={11}
                                placeholder="01XXXXXXXXX"
                                className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">
                            Account Role
                        </label>

                        <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                            <ShieldCheck size={19} className="text-green-600" />
                            <span className="text-sm font-medium text-gray-700">
                                Operator
                            </span>
                        </div>
                    </div>

                    <div className="flex justify-end border-t border-gray-100 pt-5">
                        <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {saving ? (
                                <Loader2 size={17} className="animate-spin" />
                            ) : (
                                <Save size={17} />
                            )}
                            {saving ? "Saving..." : "Save Changes"}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    );
}
