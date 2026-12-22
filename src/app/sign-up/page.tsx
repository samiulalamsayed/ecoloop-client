"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
    User,
    Mail,
    Phone,
    LockKeyhole,
    Leaf,
    Eye,
    EyeOff,
} from "lucide-react";

import { authClient } from "@/lib/auth-client";
import GoogleLoginButton from "@/components/auth/google-login-button";
import { getDashboardPath } from "@/lib/auth-redirect";

export default function SignUpPage() {
    const router = useRouter();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!name.trim()) {
            setError("Full name is required.");
            return;
        }

        if (!phoneNumber.trim()) {
            setError("Phone number is required.");
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters long.");
            return;
        }

        setLoading(true);

        try {
            const { data, error } = await authClient.signUp.email({
                name,
                email,
                password,
                phoneNumber,
                callbackURL: "/",
            });

            if (error) {
                setError(error.message || "Unable to create your account.");
                return;
            }

            const role = (
                data?.user as { role?: string } | undefined
            )?.role;

            router.replace(getDashboardPath(role));
            router.refresh();

        } catch {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="flex flex-1 items-center justify-center bg-[#f5faf5] px-5 py-12 sm:py-16">
            <div className="w-full max-w-lg rounded-2xl border border-gray-100 bg-white p-6 shadow-xl shadow-green-900/5 sm:p-9">

                {/* Brand */}
                <div className="mb-8 text-center">
                    <Link href="/" className="inline-flex items-center gap-2">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white">
                            <Leaf size={25} />
                        </div>

                        <span className="text-2xl font-bold text-gray-900">
                            Eco<span className="text-green-600">Loop</span>
                        </span>
                    </Link>

                    <h1 className="mt-7 text-2xl font-bold text-gray-900 sm:text-3xl">
                        Create Your Account
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Join EcoLoop and help build a greener future.
                    </p>
                </div>

                {/* Sign Up Form */}
                <form onSubmit={handleSignUp} className="space-y-4">

                    {/* Full Name */}
                    <div>
                        <label htmlFor="name" className="mb-2 block text-sm font-semibold text-gray-700">
                            Full Name
                        </label>

                        <div className="relative">
                            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Enter your full name"
                                required
                                autoComplete="name"
                                className="h-12 w-full rounded-xl border border-gray-200 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            />
                        </div>
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                required
                                autoComplete="email"
                                className="h-12 w-full rounded-xl border border-gray-200 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            />
                        </div>
                    </div>

                    {/* Phone Number */}
                    <div>
                        <label htmlFor="phoneNumber" className="mb-2 block text-sm font-semibold text-gray-700">
                            Phone Number
                        </label>

                        <div className="relative">
                            <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                id="phoneNumber"
                                type="tel"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                placeholder="Enter your phone number"
                                required
                                autoComplete="tel"
                                className="h-12 w-full rounded-xl border border-gray-200 pl-11 pr-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="mb-2 block text-sm font-semibold text-gray-700">
                            Password
                        </label>

                        <div className="relative">
                            <LockKeyhole size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Create a password"
                                required
                                autoComplete="new-password"
                                className="h-12 w-full rounded-xl border border-gray-200 pl-11 pr-12 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {/* Confirm Password */}
                    <div>
                        <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-gray-700">
                            Confirm Password
                        </label>

                        <div className="relative">
                            <LockKeyhole size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

                            <input
                                id="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                placeholder="Confirm your password"
                                required
                                autoComplete="new-password"
                                className="h-12 w-full rounded-xl border border-gray-200 pl-11 pr-12 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                            >
                                {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="flex h-12 w-full items-center justify-center rounded-xl bg-green-600 px-5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>
                </form>

                {/* Divider */}
                <div className="my-6 flex items-center gap-4">
                    <div className="h-px flex-1 bg-gray-200" />
                    <span className="text-xs text-gray-400">OR CONTINUE WITH</span>
                    <div className="h-px flex-1 bg-gray-200" />
                </div>

                {/* Google Sign Up */}
                <GoogleLoginButton />

                {/* Sign In Link */}
                <p className="mt-7 text-center text-sm text-gray-500">
                    Already have an account?{" "}
                    <Link
                        href="/sign-in"
                        className="font-semibold text-green-600 hover:text-green-700"
                    >
                        Sign In
                    </Link>
                </p>
            </div>
        </main>
    );
}