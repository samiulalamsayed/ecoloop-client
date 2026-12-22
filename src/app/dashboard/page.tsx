import WelcomeHeader from "@/components/dashboard/customer/welcome-header";
import StatsCards from "@/components/dashboard/customer/stats-cards";
import QuickActions from "@/components/dashboard/customer/quick-actions";
import RecentRequests from "@/components/dashboard/customer/recent-requests";

export default function CustomerDashboardPage() {
    return (
        <main className="min-h-screen bg-[#f5faf5] py-8 sm:py-10 lg:py-12">
            <div className="eco-container space-y-10">

                {/* Welcome Section */}
                <WelcomeHeader />

                {/* Statistics */}
                <StatsCards />

                {/* Quick Actions */}
                <QuickActions />

                {/* Recent Requests */}
                <RecentRequests />

            </div>
        </main>
    );
}