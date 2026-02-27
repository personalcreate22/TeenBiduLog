"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const NAV_LINKS = [
    { label: "Models", href: "/models" },
    { label: "Configure", href: "/configure" },
    { label: "Heritage", href: "/heritage" },
    { label: "Contact", href: "/contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 30);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // close mobile menu on navigate
    useEffect(() => setMenuOpen(false), [pathname]);

    const isHome = pathname === "/";

    return (
        <>
            <motion.header
                initial={{ y: -80, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className={`fixed top-0 inset-x-0 z-[60] transition-all duration-500 ${scrolled || !isHome
                        ? "bg-[rgba(11,13,16,0.92)] backdrop-blur-2xl border-b border-white/5"
                        : "bg-transparent"
                    }`}
            >
                <div className="max-w-[1600px] mx-auto px-6 xl:px-16 h-[68px] flex items-center justify-between">

                    {/* ── LOGO ── */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="flex flex-col leading-none">
                            <span
                                className="text-[9px] tracking-[0.6em] text-[#D5001C] uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                PORSCHE AG
                            </span>
                            <span
                                className="text-xl font-black tracking-[0.08em] text-white uppercase"
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                911 GT3 RS
                            </span>
                        </div>
                        <div className="hidden sm:flex items-center gap-1.5 pb-0.5">
                            <div className="w-1 h-1 rounded-full bg-[#D5001C] animate-pulse" />
                            <span
                                className="text-[9px] tracking-[0.35em] text-white/30 uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                992
                            </span>
                        </div>
                    </Link>

                    {/* ── DESKTOP NAV ── */}
                    <nav className="hidden md:flex items-center gap-1">
                        {NAV_LINKS.map((link) => {
                            const active =
                                pathname === link.href ||
                                (link.href !== "/" && pathname.startsWith(link.href));
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-4 py-2 text-[11px] tracking-[0.25em] uppercase transition-colors duration-200 ${active
                                            ? "text-white"
                                            : "text-white/50 hover:text-white/90"
                                        }`}
                                    style={{ fontFamily: "var(--font-rajdhani)" }}
                                >
                                    {link.label}
                                    {active && (
                                        <motion.span
                                            layoutId="nav-underline"
                                            className="absolute bottom-0 left-4 right-4 h-px bg-[#D5001C]"
                                        />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* ── DESKTOP CTA ── */}
                    <div className="hidden md:flex items-center gap-4">
                        <Link
                            href="/configure"
                            id="nav-configure-cta"
                            className="group flex items-center gap-2 px-5 py-2.5 border border-[#D5001C] text-[10px] tracking-[0.25em] uppercase text-white transition-all duration-300 hover:bg-[#D5001C]"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            <span>CONFIGURE</span>
                            <svg
                                className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>

                    {/* ── HAMBURGER ── */}
                    <button
                        id="nav-mobile-menu-btn"
                        aria-label="Toggle menu"
                        className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8"
                        onClick={() => setMenuOpen((v) => !v)}
                    >
                        <span className={`block h-[1.5px] bg-white transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[6.5px]" : "w-6"}`} />
                        <span className={`block h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? "opacity-0 w-0" : "w-4"}`} />
                        <span className={`block h-[1.5px] bg-white transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[6.5px]" : "w-6"}`} />
                    </button>
                </div>
            </motion.header>

            {/* ── MOBILE MENU ── */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        key="mobile-nav"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="fixed top-[68px] inset-x-0 z-50 bg-[rgba(11,13,16,0.97)] backdrop-blur-2xl border-b border-white/5"
                    >
                        <div className="max-w-[1600px] mx-auto px-6 py-6 flex flex-col gap-1">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="flex items-center justify-between py-4 border-b border-white/5 text-sm tracking-[0.2em] uppercase text-white/70 hover:text-white hover:text-[#D5001C] transition-colors duration-200"
                                    style={{ fontFamily: "var(--font-rajdhani)" }}
                                >
                                    <span>{link.label}</span>
                                    <svg className="w-4 h-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 18l6-6-6-6" />
                                    </svg>
                                </Link>
                            ))}
                            <Link
                                href="/configure"
                                className="mt-4 flex items-center justify-center gap-2 px-6 py-4 bg-[#D5001C] text-[11px] tracking-[0.3em] uppercase text-white"
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                CONFIGURE YOUR RS
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
