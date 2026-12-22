import type { ReactNode } from "react";
import OperatorSidebar from "../../components/dashboard/operator/sidebar";

export default function OperatorLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex">
                <OperatorSidebar />
                <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}