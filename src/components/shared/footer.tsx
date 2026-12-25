import Link from "next/link";
import {
    Leaf,
    Mail,
    Phone,
    MapPin,
    ArrowUpRight,
} from "lucide-react";

const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Waste Categories", href: "/waste-categories" },
];

const categoryLinks = [
    { name: "Plastic", href: "/waste-categories" },
    { name: "Paper", href: "/waste-categories" },
    { name: "Metal", href: "/waste-categories" },
    { name: "Organic", href: "/waste-categories" },
];

const company = {
    address: "Dhaka, Bangladesh",
    phone: "+8801800000000",
    email: "support@ecoloop.com",
};

const socialLinks = [
    {
        label: "Facebook",
        href: "https://www.facebook.com/",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z" />
            </svg>
        ),
    },
    {
        label: "Instagram",
        href: "https://www.instagram.com/",
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" />
            </svg>
        ),
    },
    {
        label: "LinkedIn",
        href: "https://www.linkedin.com/",
        icon: (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.5 8.5A2 2 0 1 0 6.5 4.5a2 2 0 0 0 0 4ZM5 10h3v9H5v-9Zm5 0h2.9v1.2h.1a3.2 3.2 0 0 1 2.9-1.5c3.1 0 3.6 2 3.6 4.5V19h-3v-4.2c0-1 0-2.4-1.5-2.4s-1.8 1.1-1.8 2.3V19h-3v-9Z" />
            </svg>
        ),
    },
];

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-300">
            <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 sm:py-16 lg:px-8">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

                    {/* Brand Information */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white shadow-sm">
                                <Leaf size={25} />
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-white">
                                    Eco<span className="text-green-500">Loop</span>
                                </h2>
                                <p className="text-[10px] tracking-wider text-gray-400">
                                    SMART WASTE MANAGEMENT
                                </p>
                            </div>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-gray-400">
                            EcoLoop makes waste management smarter and more
                            sustainable through efficient collection,
                            responsible recycling, and community participation.
                            Together, we can build a cleaner and greener future.
                        </p>

                        {/* Social Links */}
                        <div className="mt-6 flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Visit EcoLoop on ${social.label}`}
                                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-800 text-gray-400 transition-all duration-200 hover:-translate-y-1 hover:border-green-600 hover:bg-green-600 hover:text-white"
                                >
                                    <span className="h-[19px] w-[19px]">
                                        {social.icon}
                                    </span>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Quick Links
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {quickLinks.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-green-500"
                                    >
                                        <ArrowUpRight size={14} />
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Waste Categories */}
                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Waste Categories
                        </h3>

                        <ul className="mt-6 space-y-4">
                            {categoryLinks.map((category) => (
                                <li key={category.name}>
                                    <Link
                                        href={category.href}
                                        className="inline-flex items-center gap-2 text-sm text-gray-400 transition-colors hover:text-green-500"
                                    >
                                        <ArrowUpRight size={14} />
                                        {category.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-lg font-semibold text-white">
                            Contact Us
                        </h3>

                        <ul className="mt-6 space-y-5">
                            <li className="flex items-start gap-3">
                                <MapPin size={19} className="mt-1 shrink-0 text-green-500" />
                                <span className="text-sm leading-6 text-gray-400">
                                    {company.address}
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Mail size={19} className="shrink-0 text-green-500" />
                                <a
                                    href={`mailto:${company.email}`}
                                    className="break-all text-sm text-gray-400 transition-colors hover:text-green-500"
                                >
                                    {company.email}
                                </a>
                            </li>

                            <li className="flex items-center gap-3">
                                <Phone size={19} className="shrink-0 text-green-500" />
                                <a
                                    href={`tel:${company.phone}`}
                                    className="text-sm text-gray-400 transition-colors hover:text-green-500"
                                >
                                    {company.phone}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="mt-14 flex flex-col gap-5 border-t border-gray-800 pt-7 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-center text-xs text-gray-500 sm:text-left sm:text-sm">
                        © {new Date().getFullYear()} EcoLoop. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs sm:text-sm">
                        <Link
                            href="/privacy-policy"
                            className="text-gray-400 transition-colors hover:text-green-500"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="/terms"
                            className="text-gray-400 transition-colors hover:text-green-500"
                        >
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}