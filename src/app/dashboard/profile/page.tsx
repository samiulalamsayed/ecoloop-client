"use client";

import { useEffect, useRef, useState } from "react";
import { authClient } from "@/lib/auth-client";
import { apiRequest } from "@/lib/api";
import { toast } from "sonner";

import {
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    Loader2,
    Leaf,
    Camera,
    Save,
} from "lucide-react";

interface UserProfile {
    name: string;
    email: string;
    image: string;
    phoneNumber: string;
    role: string;
}

interface ProfileResponse {
    success: boolean;
    message: string;
    data: UserProfile;
}

interface UpdateResponse {
    success: boolean;
    message: string;
}

interface ImageResponse {
    success: boolean;
    message: string;
    data: {
        imageUrl: string;
    };
}

export default function ProfilePage() {
    const { data: session, isPending } = authClient.useSession();

    const [profile, setProfile] = useState<UserProfile | null>(null);

    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [image, setImage] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    // Load Profile
    useEffect(() => {
        if (isPending) return;

        if (!session?.user) {
            setLoading(false);
            return;
        }

        async function loadProfile() {
            try {
                const result = await apiRequest<ProfileResponse>(
                    "/api/users/me"
                );

                setProfile(result.data);

                setName(result.data.name);
                setPhoneNumber(result.data.phoneNumber);
                setImage(result.data.image);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : "Failed to load profile."
                );
            } finally {
                setLoading(false);
            }
        }

        loadProfile();
    }, [session?.user?.id, isPending]);

    // Update Profile
    async function handleSubmit(
        e: React.FormEvent<HTMLFormElement>
    ) {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Name is required.");
            return;
        }

        if (
            phoneNumber.trim() &&
            !/^01[3-9]\d{8}$/.test(phoneNumber.trim())
        ) {
            toast.error("Please enter a valid Bangladeshi phone number.");
            return;
        }

        setSaving(true);

        try {
            const result = await apiRequest<UpdateResponse>(
                "/api/users/me",
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        name: name.trim(),
                        phoneNumber: phoneNumber.trim(),
                    }),
                }
            );

            setProfile((prev) =>
                prev
                    ? {
                        ...prev,
                        name: name.trim(),
                        phoneNumber: phoneNumber.trim(),
                    }
                    : prev
            );

            toast.success(result.message);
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

    // Upload Profile Picture
    async function handleImageUpload(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        const file = e.target.files?.[0];

        if (!file) return;

        if (
            !["image/jpeg", "image/png", "image/webp"].includes(file.type)
        ) {
            toast.error("Only JPEG, PNG and WEBP images are allowed!");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error("Image size cannot exceed 5 MB!");
            e.target.value = "";
            return;
        }

        const formData = new FormData();
        formData.append("image", file);

        setUploading(true);

        try {
            const result = await apiRequest<ImageResponse>(
                "/api/users/me/image",
                {
                    method: "PATCH",
                    body: formData,
                }
            );

            setImage(result.data.imageUrl);

            setProfile((prev) =>
                prev
                    ? {
                        ...prev,
                        image: result.data.imageUrl,
                    }
                    : prev
            );

            toast.success(result.message);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : "Failed to upload profile picture."
            );
        } finally {
            setUploading(false);
            e.target.value = "";
        }
    }

    if (isPending || loading) {
        return (
            <main className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-green-600" />
            </main>
        );
    }

    if (!session?.user || !profile) {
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

    const formattedRole =
        profile.role.charAt(0).toUpperCase() + profile.role.slice(1);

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
                        View and update your personal information.
                    </p>
                </div>

                <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-8 sm:px-8">
                        <div className="flex flex-col items-center gap-4 sm:flex-row">
                            <div className="relative">
                                <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-white/30 bg-white text-green-700">
                                    {image ? (
                                        <img
                                            src={image}
                                            alt={name || "Profile"}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <span className="text-3xl font-bold">
                                            {name.trim().charAt(0).toUpperCase() ||
                                                "U"}
                                        </span>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={() =>
                                        fileInputRef.current?.click()
                                    }
                                    disabled={uploading}
                                    aria-label="Change profile picture"
                                    className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white text-green-700 shadow-sm disabled:opacity-60"
                                >
                                    {uploading ? (
                                        <Loader2
                                            size={15}
                                            className="animate-spin"
                                        />
                                    ) : (
                                        <Camera size={15} />
                                    )}
                                </button>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    onChange={handleImageUpload}
                                    className="hidden"
                                />
                            </div>

                            <div className="text-center text-white sm:text-left">
                                <h2 className="text-2xl font-bold">
                                    {name || "EcoLoop User"}
                                </h2>

                                <p className="mt-1 text-sm text-green-50">
                                    {profile.email}
                                </p>

                                <span className="mt-3 inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white">
                                    {formattedRole}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Profile Form */}
                    <form
                        onSubmit={handleSubmit}
                        className="space-y-6 p-6 sm:p-8"
                    >
                        <h3 className="text-lg font-semibold text-gray-900">
                            Personal Information
                        </h3>

                        {/* Full Name */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Full Name
                            </label>

                            <div className="relative">
                                <UserRound className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) =>
                                        setName(e.target.value)
                                    }
                                    required
                                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                />
                            </div>
                        </div>

                        {/* Email */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="email"
                                    value={profile.email}
                                    readOnly
                                    className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-500 outline-none"
                                />
                            </div>

                            <p className="mt-1 text-xs text-gray-400">
                                Email address cannot be changed.
                            </p>
                        </div>

                        {/* Phone */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Phone Number
                            </label>

                            <div className="relative">
                                <Phone className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />

                                <input
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) =>
                                        setPhoneNumber(e.target.value)
                                    }
                                    maxLength={11}
                                    placeholder="01XXXXXXXXX"
                                    className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                                />
                            </div>
                        </div>

                        {/* Account Role */}
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-gray-700">
                                Account Role
                            </label>

                            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3">
                                <ShieldCheck className="h-5 w-5 text-green-600" />

                                <span className="text-sm font-medium text-gray-700">
                                    {formattedRole}
                                </span>
                            </div>
                        </div>

                        {/* Save Button */}
                        <div className="flex justify-end border-t border-gray-100 pt-5">
                            <button
                                type="submit"
                                disabled={saving || uploading}
                                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {saving ? (
                                    <Loader2
                                        size={17}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <Save size={17} />
                                )}

                                {saving ? "Saving..." : "Save Changes"}
                            </button>
                        </div>
                    </form>

                    {/* Footer */}
                    <div className="border-t border-gray-100 bg-green-50/60 px-6 py-5 sm:px-8">
                        <div className="flex items-center gap-3">
                            <Leaf className="h-6 w-6 shrink-0 text-green-600" />

                            <p className="text-sm text-gray-600">
                                Thank you for being part of EcoLoop and
                                helping build a cleaner, greener future.
                            </p>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}