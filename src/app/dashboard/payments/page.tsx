import Link from "next/link";
import {
    CreditCard,
    ShieldCheck,
    Clock3,
    ArrowLeft,
    ArrowRight,
    Wallet,
} from "lucide-react";

export default function CustomerPaymentsPage() {
    return (
        <main className="min-h-screen bg-[#f5faf5] px-4 py-8 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl space-y-7">

                <div>
                    <p className="text-sm font-semibold text-green-600">
                        Customer Dashboard
                    </p>

                    <h1 className="mt-2 text-2xl font-bold text-gray-900 sm:text-3xl">
                        Payments
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Manage your collection payments and view payment history.
                    </p>
                </div>

                <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        <div className="flex flex-col justify-center p-7 sm:p-10">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                                <CreditCard size={28} />
                            </div>

                            <span className="mt-6 w-fit rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700">
                                PAYMENT SYSTEM COMING SOON
                            </span>

                            <h2 className="mt-4 text-2xl font-bold leading-tight text-gray-900 sm:text-3xl">
                                Secure Payments,
                                <span className="block text-green-600">
                                    Coming Your Way.
                                </span>
                            </h2>

                            <p className="mt-4 max-w-md text-sm leading-7 text-gray-500">
                                We are preparing a secure online payment
                                experience for your waste collection services.
                                Soon, you will be able to pay your collection
                                fees and track your payment history here.
                            </p>

                            <Link
                                href="/dashboard/requests"
                                className="mt-7 inline-flex w-fit items-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-green-700"
                            >
                                View Collection Requests
                                <ArrowRight size={17} />
                            </Link>
                        </div>

                        <div className="relative flex min-h-[300px] items-center justify-center overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 p-8">
                            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-green-200/40" />
                            <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-emerald-200/40" />

                            <div className="relative w-full max-w-sm rounded-2xl border border-white/80 bg-white/90 p-6 shadow-xl backdrop-blur">
                                <div className="flex items-center justify-between">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                                        <Wallet size={22} />
                                    </div>

                                    <ShieldCheck
                                        size={24}
                                        className="text-green-600"
                                    />
                                </div>

                                <p className="mt-6 text-sm font-medium text-gray-500">
                                    Payment Dashboard
                                </p>

                                <h3 className="mt-2 text-xl font-bold text-gray-800">
                                    Secure & Convenient
                                </h3>

                                <div className="mt-6 space-y-3">
                                    <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                                        <CreditCard
                                            size={19}
                                            className="text-green-600"
                                        />

                                        <span className="text-sm font-medium text-gray-600">
                                            Online Payment
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                                        <Clock3
                                            size={19}
                                            className="text-green-600"
                                        />

                                        <span className="text-sm font-medium text-gray-600">
                                            Payment History
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                                        <ShieldCheck
                                            size={19}
                                            className="text-green-600"
                                        />

                                        <span className="text-sm font-medium text-gray-600">
                                            Secure Transactions
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-5 h-2 overflow-hidden rounded-full bg-green-100">
                                    <div className="h-full w-2/3 rounded-full bg-green-500" />
                                </div>

                                <p className="mt-2 text-right text-xs font-medium text-green-700">
                                    Payment integration in progress
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-green-600"
                >
                    <ArrowLeft size={16} />
                    Back to Dashboard
                </Link>
            </div>
        </main>
    );
}