"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const FOOTER_LINKS = {
    EXPLORE: [
        { label: "Models", href: "/models" },
        { label: "Configure", href: "/configure" },
        { label: "Heritage", href: "/heritage" },
        { label: "Contact", href: "/contact" },
    ],
    MOTORSPORT: [
        { label: "GT3 Cup", href: "/heritage" },
        { label: "Carrera Cup", href: "/heritage" },
        { label: "Supercup", href: "/heritage" },
        { label: "Le Mans History", href: "/heritage" },
    ],
    COMPANY: [
        { label: "Newsroom", href: "/contact" },
        { label: "Careers", href: "/contact" },
        { label: "Press Kit", href: "/contact" },
        { label: "Dealers", href: "/contact" },
    ],
};

export default function Footer() {
    return (
        <footer className="relative bg-[#0B0D10] border-t border-white/5">
            {/* Top accent */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[rgba(213,0,28,0.35)] to-transparent" />

            <div className="max-w-[1400px] mx-auto px-6 md:px-16">

                {/* Main grid */}
                <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-12">

                    {/* Brand block */}
                    <div>
                        <div className="mb-1">
                            <span
                                className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                PORSCHE AG
                            </span>
                        </div>
                        <Link
                            href="/"
                            className="block text-2xl font-black tracking-[0.08em] text-white uppercase mb-6"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            911 GT3 RS
                        </Link>
                        <p
                            className="text-xs text-white/30 leading-relaxed tracking-wide max-w-xs mb-8"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            Built in Weissach. Proven at the Nürburgring.
                            The most extreme road-legal 911 ever produced.
                        </p>

                        {/* CTA */}
                        <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
                            <Link
                                href="/configure"
                                id="footer-configure-cta"
                                className="inline-flex items-center gap-3 px-7 py-3.5 bg-[#D5001C] text-[9px] tracking-[0.3em] uppercase text-white hover:bg-[#B0001A] transition-colors duration-200"
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                CONFIGURE YOUR RS
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
                        <div key={heading}>
                            <p
                                className="text-[7px] tracking-[0.6em] text-white/20 uppercase mb-5"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                {heading}
                            </p>
                            <ul className="flex flex-col gap-3.5">
                                {links.map((link) => (
                                    <li key={link.label}>
                                        <Link
                                            href={link.href}
                                            className="text-xs tracking-[0.15em] text-white/40 hover:text-white transition-colors duration-200 uppercase"
                                            style={{ fontFamily: "var(--font-rajdhani)" }}
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom legal bar */}
                <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p
                        className="text-[9px] tracking-wider text-white/15 uppercase"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        © 2024 Porsche AG. All specifications subject to change without notice.
                    </p>
                    <div className="flex items-center gap-6">
                        {["PRIVACY", "LEGAL", "COOKIES", "IMPRINT"].map((item) => (
                            <button
                                key={item}
                                className="text-[9px] tracking-[0.3em] text-white/15 hover:text-white/50 transition-colors duration-200 uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                {item}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
