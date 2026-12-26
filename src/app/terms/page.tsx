import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Terms & Conditions | EcoLoop",
    description: "The terms governing use of the EcoLoop platform.",
};

export default function TermsPage() {
    return (
        <main className="flex-1 bg-[#f7faf7] px-5 py-12 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-3xl rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
                <h1 className="text-3xl font-bold text-gray-900">
                    Terms &amp; Conditions
                </h1>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                    By creating an account or using EcoLoop, you agree to
                    these terms. EcoLoop provides waste collection
                    scheduling, tracking, payment, and recycling record
                    services through its customer, operator, and admin
                    dashboards.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Accounts
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    You are responsible for keeping your account credentials
                    secure and for the accuracy of the information you
                    provide, including your pickup address and contact phone
                    number. Public registration creates a customer account;
                    operator and administrator accounts are managed by the
                    platform administrator.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Collection Requests
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    Estimated weights provided at booking are used for
                    initial pricing only. The final collection fee is
                    calculated from the actual collected weight recorded by
                    the assigned operator. Requests can be cancelled by the
                    customer before collection begins.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Payments
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    Payments are processed through our payment gateway.
                    A request is marked paid only after successful payment
                    verification. Fees are based on the category prices
                    published on the platform.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Acceptable Use
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    You agree not to misuse the platform, provide false
                    pickup information, or attempt to access another
                    user&rsquo;s account or data.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Contact Us
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    Questions about these terms can be sent to
                    support@ecoloop.com.
                </p>
            </div>
        </main>
    );
}
