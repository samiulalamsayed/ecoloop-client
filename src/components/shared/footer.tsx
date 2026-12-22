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

const socialLinks = [
    { label: "Facebook", href: "#" },
    { label: "Instagram", href: "#" },
    { label: "LinkedIn", href: "#" },
];

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-gray-300">
            <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8">

                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">

                    {/* Brand Information */}
                    <div>
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white">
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
                            A smarter way to collect, manage, and recycle
                            waste for a cleaner and greener future.
                        </p>

                        {/* Social Links */}
                        <div className="mt-6 flex items-center gap-3">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.label}
                                    href={social.href}
                                    aria-label={social.label}
                                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-800 text-xs font-bold text-gray-400 transition-colors hover:border-green-600 hover:bg-green-600 hover:text-white"
                                >
                                    {social.label.slice(0, 1)}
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
                                <MapPin
                                    size={19}
                                    className="mt-1 shrink-0 text-green-500"
                                />

                                <span className="text-sm leading-6 text-gray-400">
                                    Contact address will be updated soon.
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Mail
                                    size={19}
                                    className="shrink-0 text-green-500"
                                />

                                <span className="text-sm text-gray-400">
                                    Contact email will be updated soon.
                                </span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Phone
                                    size={19}
                                    className="shrink-0 text-green-500"
                                />

                                <span className="text-sm text-gray-400">
                                    Contact phone will be updated soon.
                                </span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Footer */}
                <div className="mt-14 flex flex-col gap-5 border-t border-gray-800 pt-7 sm:flex-row sm:items-center sm:justify-between">

                    <p className="text-center text-xs text-gray-500 sm:text-left sm:text-sm">
                        © {new Date().getFullYear()} EcoLoop. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm">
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