"use client";

import { useEffect, useRef, useState } from "react";
import { apiRequest } from "@/lib/api";
import { toast } from "sonner";
import {
    UserRound,
    Mail,
    Phone,
    ShieldCheck,
    Save,
    Loader2,
    Camera,
} from "lucide-react";

interface OperatorProfile {
    fullName: string;
    email: string;
    phoneNumber: string;
}

interface ProfileResponse {
    success: boolean;
    data: {
        operator: OperatorProfile;
        image: string;
    };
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

export default function OperatorProfilePage() {
    const [profile, setProfile] = useState<OperatorProfile | null>(null);

    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [image, setImage] = useState("");

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);

    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        async function loadProfile() {
            try {
                const result = await apiRequest<ProfileResponse>(
                    "/api/operators/me"
                );

                setProfile(result.data.operator);
                setName(result.data.operator.fullName);
                setPhoneNumber(result.data.operator.phoneNumber);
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
    }, []);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (!name.trim()) {
            toast.error("Name is required.");
            return;
        }

        if (!/^01[3-9]\d{8}$/.test(phoneNumber.trim())) {
            toast.error("Please enter a valid Bangladeshi phone number.");
            return;
        }

        setSaving(true);

        try {
            const result = await apiRequest<UpdateResponse>(
                "/api/operators/me",
                {
                    method: "PATCH",
                    body: JSON.stringify({
                        fullName: name.trim(),
                        phoneNumber: phoneNumber.trim(),
                    }),
                }
            );

            setProfile((prev) =>
                prev
                    ? {
                        ...prev,
                        fullName: name.trim(),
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

    async function handleImageUpload(
        e: React.ChangeEvent<HTMLInputElement>
    ) {
        const file = e.target.files?.[0];

        if (!file) return;

        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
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
                "/api/operators/me/image",
                {
                    method: "PATCH",
                    body: formData,
                }
            );

            setImage(result.data.imageUrl);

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

    if (loading) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center">
                <Loader2 className="animate-spin text-green-600" size={32} />
            </div>
        );
    }

    if (!profile) return null;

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
                        <div className="relative">
                            <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-full border-2 border-white/40 bg-white/20 text-white">
                                {image ? (
                                    <img
                                        src={image}
                                        alt="Profile"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <UserRound size={32} />
                                )}
                            </div>

                            <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploading}
                                className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-white text-green-700 shadow-sm disabled:opacity-60"
                                aria-label="Change profile picture"
                            >
                                {uploading ? (
                                    <Loader2
                                        size={14}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <Camera size={14} />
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

                        <div>
                            <h2 className="text-xl font-bold text-white">
                                {name || profile.fullName}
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
                                value={profile.email}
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
                            <ShieldCheck
                                size={19}
                                className="text-green-600"
                            />
                            <span className="text-sm font-medium text-gray-700">
                                Operator
                            </span>
                        </div>
                    </div>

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
            </section>
        </div>
    );
}