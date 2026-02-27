"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";

const MODELS = [
    {
        id: "911-gt3-rs",
        name: "911 GT3 RS",
        tagline: "The ultimate track weapon",
        category: "SPORTS",
        hp: "518",
        rpm: "9,000",
        accel: "3.2s",
        price: "€ 229,200",
        accent: "#D5001C",
        badge: "FLAGSHIP",
    },
    {
        id: "911-gt3",
        name: "911 GT3",
        tagline: "Precision without compromise",
        category: "SPORTS",
        hp: "510",
        rpm: "8,400",
        accel: "3.4s",
        price: "€ 165,200",
        accent: "#D5001C",
        badge: null,
    },
    {
        id: "911-turbo-s",
        name: "911 Turbo S",
        tagline: "Everyday supercar",
        category: "SPORTS",
        hp: "650",
        rpm: "6,750",
        accel: "2.7s",
        price: "€ 246,527",
        accent: "#B0B0B0",
        badge: "FASTEST 911",
    },
    {
        id: "taycan-turbo-gt",
        name: "Taycan Turbo GT",
        tagline: "The electric 911 moment",
        category: "ELECTRIC",
        hp: "1,092",
        rpm: "N/A",
        accel: "2.2s",
        price: "€ 230,200",
        accent: "#00C8FF",
        badge: "ELECTRIC",
    },
    {
        id: "panamera-turbo",
        name: "Panamera Turbo",
        tagline: "Sports car DNA. Four doors.",
        category: "GRAN TURISMO",
        hp: "630",
        rpm: "6,000",
        accel: "3.1s",
        price: "€ 167,700",
        accent: "#B0B0B0",
        badge: null,
    },
    {
        id: "cayenne-turbo-gt",
        name: "Cayenne Turbo GT",
        tagline: "SUV redefined at the limit",
        category: "SUV",
        hp: "729",
        rpm: "6,750",
        accel: "3.3s",
        price: "€ 197,800",
        accent: "#FFD600",
        badge: "NÜRBURGRING RECORD",
    },
];

const CATEGORIES = ["ALL", "SPORTS", "ELECTRIC", "GRAN TURISMO", "SUV"];

interface ModelCardProps {
    model: typeof MODELS[0];
    index: number;
    inView: boolean;
}

function ModelCard({ model, index, inView }: ModelCardProps) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.article
            key={model.id}
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative group bg-[#0F1114] border border-white/5 overflow-hidden cursor-pointer"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
        >
            {/* Top accent line */}
            <motion.div
                className="absolute top-0 inset-x-0 h-[1px]"
                animate={{ backgroundColor: hovered ? model.accent : "rgba(255,255,255,0.06)" }}
                transition={{ duration: 0.3 }}
            />

            <div className="p-8">
                {/* Badge */}
                {model.badge && (
                    <div
                        className="inline-flex items-center mb-5 px-2.5 py-1 text-[8px] tracking-[0.4em] uppercase"
                        style={{
                            color: model.accent,
                            border: `1px solid ${model.accent}40`,
                            fontFamily: "var(--font-rajdhani)",
                        }}
                    >
                        {model.badge}
                    </div>
                )}

                {/* Name & tagline */}
                <div className="mb-8">
                    <p
                        className="text-[9px] tracking-[0.45em] text-white/25 uppercase mb-2"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        {model.category}
                    </p>
                    <h2
                        className="text-2xl font-black text-white uppercase leading-tight tracking-tight mb-2"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        {model.name}
                    </h2>
                    <p
                        className="text-xs text-white/40 tracking-wider"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        {model.tagline}
                    </p>
                </div>

                {/* Specs strip */}
                <div className="grid grid-cols-3 gap-3 mb-8 pb-8 border-b border-white/5">
                    {[
                        { l: "POWER", v: model.hp, u: "HP" },
                        { l: "RPM", v: model.rpm, u: "" },
                        { l: "0–100", v: model.accel, u: "" },
                    ].map((s) => (
                        <div key={s.l}>
                            <p
                                className="text-[7px] tracking-[0.4em] text-white/20 uppercase mb-1"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                {s.l}
                            </p>
                            <p
                                className="text-lg font-black text-white leading-none"
                                style={{ fontFamily: "var(--font-orbitron)", color: hovered ? model.accent : "white" }}
                            >
                                {s.v}
                                {s.u && <span className="text-[9px] ml-0.5 font-normal" style={{ color: model.accent, fontFamily: "var(--font-rajdhani)" }}>{s.u}</span>}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Price + CTA */}
                <div className="flex items-center justify-between">
                    <div>
                        <p
                            className="text-[7px] tracking-[0.4em] text-white/20 uppercase mb-0.5"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            FROM
                        </p>
                        <p
                            className="text-base font-bold text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            {model.price}
                        </p>
                    </div>
                    <Link
                        href={`/configure?model=${model.id}`}
                        className="flex items-center gap-2 text-[9px] tracking-[0.2em] uppercase transition-colors duration-200"
                        style={{
                            color: hovered ? model.accent : "rgba(255,255,255,0.35)",
                            fontFamily: "var(--font-rajdhani)",
                        }}
                    >
                        CONFIGURE
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>

            {/* Hover glow overlay */}
            <AnimatePresence>
                {hovered && (
                    <motion.div
                        key="glow"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            background: `radial-gradient(ellipse at 0% 0%, ${model.accent}08 0%, transparent 60%)`,
                        }}
                    />
                )}
            </AnimatePresence>
        </motion.article>
    );
}

export default function ModelsClient() {
    const [activeCategory, setActiveCategory] = useState("ALL");
    const headerRef = useRef<HTMLDivElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);
    const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
    const gridInView = useInView(gridRef, { once: true, margin: "-60px" });

    const filtered = activeCategory === "ALL"
        ? MODELS
        : MODELS.filter((m) => m.category === activeCategory);

    return (
        <main className="min-h-screen bg-[#0B0D10] pt-[68px]">

            {/* ── HERO HEADER ── */}
            <section className="relative py-24 px-6 md:px-16 overflow-hidden grid-bg">
                <div
                    className="absolute inset-0"
                    style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(213,0,28,0.06) 0%, transparent 60%)" }}
                />
                <div ref={headerRef} className="relative max-w-[1400px] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={headerInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex items-center gap-4 mb-5">
                            <div className="h-px w-12 bg-[#D5001C]" />
                            <span
                                className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                PORSCHE LINEUP
                            </span>
                        </div>
                        <h1
                            className="text-[clamp(40px,7vw,96px)] font-black uppercase leading-none tracking-tight text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            THE
                            <br />
                            <span className="text-white/20">MODELS</span>
                        </h1>
                        <p
                            className="mt-6 max-w-md text-sm text-white/40 leading-relaxed tracking-wide"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            Every Porsche begins with a question: how can we do this better?
                            From the 911 GT3 RS to the Taycan Turbo GT — six decades of the answer.
                        </p>
                    </motion.div>

                    {/* Category filter */}
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        animate={headerInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="mt-12 flex flex-wrap gap-2"
                    >
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                id={`category-filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
                                onClick={() => setActiveCategory(cat)}
                                className="px-4 py-2 text-[9px] tracking-[0.3em] uppercase transition-all duration-200 border"
                                style={{
                                    fontFamily: "var(--font-rajdhani)",
                                    borderColor: activeCategory === cat ? "#D5001C" : "rgba(255,255,255,0.1)",
                                    color: activeCategory === cat ? "white" : "rgba(255,255,255,0.35)",
                                    backgroundColor: activeCategory === cat ? "rgba(213,0,28,0.12)" : "transparent",
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ── MODELS GRID ── */}
            <section className="px-6 md:px-16 py-20">
                <div ref={gridRef} className="max-w-[1400px] mx-auto">
                    <motion.div
                        layout
                        className="grid md:grid-cols-2 xl:grid-cols-3 gap-px bg-white/4"
                    >
                        <AnimatePresence mode="wait">
                            {filtered.map((model, i) => (
                                <ModelCard
                                    key={model.id}
                                    model={model}
                                    index={i}
                                    inView={gridInView}
                                />
                            ))}
                        </AnimatePresence>
                    </motion.div>

                    {filtered.length === 0 && (
                        <div className="py-32 text-center">
                            <p className="text-white/20 text-sm tracking-widest uppercase" style={{ fontFamily: "var(--font-rajdhani)" }}>
                                No models in this category
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* ── BOTTOM CTA BANNER ── */}
            <section className="px-6 md:px-16 py-24 border-t border-white/5">
                <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                    <div>
                        <h2
                            className="text-3xl font-black uppercase text-white mb-2"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            Not sure which model?
                        </h2>
                        <p className="text-white/40 text-sm tracking-wide" style={{ fontFamily: "var(--font-rajdhani)" }}>
                            Our specialists will match you to the perfect Porsche.
                        </p>
                    </div>
                    <Link
                        href="/contact"
                        id="models-contact-cta"
                        className="flex items-center gap-3 px-8 py-4 bg-[#D5001C] text-[10px] tracking-[0.3em] uppercase text-white transition-opacity hover:opacity-90"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        SPEAK TO A SPECIALIST
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </section>
        </main>
    );
}
