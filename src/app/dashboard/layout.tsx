import CustomerSidebar from "@/components/dashboard/customer/sidebar";

interface CustomerDashboardLayoutProps {
    children: React.ReactNode;
}

export default function CustomerDashboardLayout({
    children,
}: CustomerDashboardLayoutProps) {
    return (
        <div className="flex min-h-screen bg-[#f5faf5]">
            {/* Dashboard Sidebar */}
            <CustomerSidebar />

            {/* Dashboard Main Content */}
            <div className="min-w-0 flex-1">
                {children}
            </div>
        </div>
    );
}