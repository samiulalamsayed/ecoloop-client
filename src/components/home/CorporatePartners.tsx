"use client";

import Image from "next/image";

type Partner = {
    name: string;
    domain: string;
    initials: string;
};

const firstRow: Partner[] = [
    { name: "Grameenphone", domain: "grameenphone.com", initials: "GP" },
    { name: "PRAN-RFL Group", domain: "pranfoods.net", initials: "PR" },
    { name: "Bashundhara Group", domain: "bashundharagroup.com", initials: "BG" },
    { name: "Square Group", domain: "squaregroup.com", initials: "SQ" },
    { name: "Akij Group", domain: "akij.net", initials: "AK" },
    { name: "Walton", domain: "waltonbd.com", initials: "WL" },
    { name: "BEXIMCO", domain: "beximco.com", initials: "BX" },
    { name: "ACI Limited", domain: "aci-bd.com", initials: "ACI" },
    { name: "Meghna Group", domain: "meghnagroupbd.com", initials: "MG" },
    { name: "City Group", domain: "citygroup.com.bd", initials: "CG" },
    { name: "BRAC", domain: "brac.net", initials: "BR" },
    { name: "bKash", domain: "bkash.com", initials: "bK" },
    { name: "Robi", domain: "robi.com.bd", initials: "RB" },
    { name: "Banglalink", domain: "banglalink.net", initials: "BL" },
    { name: "DBL Group", domain: "dbl-group.com", initials: "DBL" },
];

const secondRow: Partner[] = [
    { name: "BRAC Bank", domain: "bracbank.com", initials: "BB" },
    { name: "Dutch-Bangla Bank", domain: "dutchbanglabank.com", initials: "DB" },
    { name: "The City Bank", domain: "thecitybank.com", initials: "CB" },
    { name: "Sonali Bank", domain: "sonalibank.com.bd", initials: "SB" },
    { name: "Agrani Bank", domain: "agranibank.org", initials: "AB" },
    { name: "Bangladesh Bank", domain: "bb.org.bd", initials: "BD" },
    { name: "Petrobangla", domain: "petrobangla.org.bd", initials: "PB" },
    { name: "Bangladesh Railway", domain: "railway.gov.bd", initials: "BR" },
    { name: "Biman Bangladesh", domain: "biman-airlines.com", initials: "BM" },
    { name: "Berger Paints", domain: "bergerbd.com", initials: "BP" },
    { name: "Transcom Group", domain: "transcombd.com", initials: "TG" },
    { name: "Ha-Meem Group", domain: "ha-meemgroup.com", initials: "HM" },
    { name: "Abul Khair Group", domain: "abulkhairgroup.com", initials: "AK" },
    { name: "LafargeHolcim Bangladesh", domain: "lafargeholcim.com", initials: "LH" },
    { name: "Nagad", domain: "nagad.com.bd", initials: "NG" },
];


function PartnerCard({ partner }: { partner: Partner }) {
    return (
        <a
            href={`https://${partner.domain}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={partner.name}
            className="group flex h-[88px] w-[190px] flex-none items-center gap-3 rounded-xl border border-gray-100 bg-white px-5 shadow-sm transition-all duration-300 hover:border-green-200 hover:shadow-md sm:w-[210px]"
        >
            <div className="relative flex h-11 w-11 flex-none items-center justify-center overflow-hidden rounded-lg bg-gray-50">
                <span className="text-sm font-extrabold text-[#087A55]">
                    {partner.initials}
                </span>

                <Image
                    src={`https://www.google.com/s2/favicons?domain=${partner.domain}&sz=128`}
                    alt={`${partner.name} logo`}
                    fill
                    sizes="44px"
                    className="bg-white object-contain p-1"
                    onError={(event) => {
                        event.currentTarget.style.display = "none";
                    }}
                    unoptimized
                />
            </div>

            <span className="line-clamp-2 text-sm font-semibold leading-5 text-gray-600 transition-colors duration-300 group-hover:text-[#087A55]">
                {partner.name}
            </span>
        </a>
    );
}

function MarqueeRow({
    partners,
    direction = "left",
}: {
    partners: Partner[];
    direction?: "left" | "right";
}) {
    return (
        <div className="marquee-container overflow-hidden">
            <div
                className={`marquee-track flex w-max gap-4 py-3 ${direction === "right"
                    ? "marquee-right"
                    : "marquee-left"
                    }`}
            >
                {[...partners, ...partners].map((partner, index) => (
                    <PartnerCard
                        key={`${partner.name}-${index}`}
                        partner={partner}
                    />
                ))}
            </div>
        </div>
    );
}

export default function CorporatePartners() {
    return (
        <section className="overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
            <div className="mx-auto mb-12 max-w-7xl px-4 text-center sm:px-6 lg:px-8">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#087A55]">
                    <span className="h-2 w-2 rounded-full bg-[#08A94E]" />
                    WASTE MANAGEMENT PARTNERS
                </span>

                <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                    Organizations We{" "}
                    <span className="text-[#087A55]">Serve</span>
                </h2>

                <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-500 sm:text-base">
                    Partnering with businesses and institutions to provide
                    responsible waste management solutions and create a
                    cleaner, more sustainable Bangladesh.
                </p>
            </div>

            <div className="relative space-y-3">
                {/* Left to Right */}
                <MarqueeRow partners={firstRow} direction="right" />

                {/* Right to Left */}
                <MarqueeRow partners={secondRow} direction="left" />

                {/* Side Fade */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24" />
            </div>

            <div className="mt-9 text-center">
                <p className="text-sm font-medium text-gray-500 sm:text-base">
                    Building connections for a greener tomorrow.
                </p>
            </div>

            <style jsx global> {`
                .marquee-track {
                    animation-duration: 65s;
                    animation-timing-function: linear;
                    animation-iteration-count: infinite;
                    will-change: transform;
                }

                .marquee-left {
                    animation-name: move-left;
                }

                .marquee-right {
                    animation-name: move-right;
                }

                .marquee-container:hover .marquee-track {
                    animation-play-state: paused;
                }

                @keyframes move-left {
                    from {
                        transform: translateX(0);
                    }
                    to {
                        transform: translateX(-50%);
                    }
                }

                @keyframes move-right {
                    from {
                        transform: translateX(-50%);
                    }
                    to {
                        transform: translateX(0);
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .marquee-track {
                        animation: none;
                    }
                }
            `}</style>
        </section>
    );
}
