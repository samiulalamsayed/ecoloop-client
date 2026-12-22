import Link from "next/link";
import {
    LayoutDashboard,
    PackagePlus,
    ClipboardList,
    Recycle,
    ArrowRight,
} from "lucide-react";

export default function CustomerDashboardPage() {
    return (
        <main className="min-h-screen bg-[#f5faf5] py-10 sm:py-14">
            <div className="eco-container">

                <div className="mb-10">
                    <p className="text-sm font-semibold text-green-600">
                        CUSTOMER PANEL
                    </p>

                    <h1 className="mt-2 text-3xl font-bold text-gray-900">
                        My Dashboard
                    </h1>

                    <p className="mt-2 text-gray-500">
                        Manage your waste collection requests and recycling activities.
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <Link
                        href="/dashboard/request-pickup"
                        className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
                            <PackagePlus size={24} />
                        </div>

                        <h2 className="mt-5 text-lg font-bold text-gray-900">
                            Request Pickup
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Schedule a waste collection from your doorstep.
                        </p>

                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-600">
                            Create Request
                            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                        </span>
                    </Link>

                    <Link
                        href="/dashboard/my-requests"
                        className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                            <ClipboardList size={24} />
                        </div>

                        <h2 className="mt-5 text-lg font-bold text-gray-900">
                            My Requests
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            View and track your waste collection requests.
                        </p>

                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-600">
                            View Requests
                            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                        </span>
                    </Link>

                    <Link
                        href="/waste-categories"
                        className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    >
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <Recycle size={24} />
                        </div>

                        <h2 className="mt-5 text-lg font-bold text-gray-900">
                            Waste Categories
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Explore recyclable waste categories and services.
                        </p>

                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-green-600">
                            Explore Categories
                            <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                        </span>
                    </Link>

                </div>
            </div>
        </main>
    );
}