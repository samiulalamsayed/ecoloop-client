import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy | EcoLoop",
    description: "How EcoLoop collects, uses, and protects your information.",
};

export default function PrivacyPolicyPage() {
    return (
        <main className="flex-1 bg-[#f7faf7] px-5 py-12 sm:py-16 lg:px-8">
            <div className="mx-auto max-w-3xl rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-10">
                <h1 className="text-3xl font-bold text-gray-900">
                    Privacy Policy
                </h1>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                    EcoLoop (&ldquo;we&rdquo;) operates a smart waste
                    collection and recycling platform. This policy explains
                    what information we collect and how we use it.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Information We Collect
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    Account information such as your name, email address,
                    phone number, and profile image; collection requests
                    including pickup address, selected waste categories, and
                    estimated quantities; and payment transaction records
                    created through our payment gateway.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    How We Use Your Information
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    We use your information to operate collection requests,
                    assign operators, calculate collection fees, process
                    payments, record recycling outcomes, send in-app
                    notifications about your requests, and improve our
                    services.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Data Sharing
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    Your request and contact details are shared with the
                    operator assigned to your collection where necessary to
                    complete the service. Payment processing is handled by
                    our payment gateway provider; we do not store your card
                    details.
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Security
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    Passwords are securely hashed by our authentication
                    provider, and access to platform data is restricted by
                    role (customer, operator, and administrator).
                </p>

                <h2 className="mt-8 text-xl font-bold text-gray-900">
                    Contact Us
                </h2>
                <p className="mt-3 text-sm leading-7 text-gray-600">
                    Questions about this policy can be sent to
                    support@ecoloop.com.
                </p>
            </div>
        </main>
    );
}
