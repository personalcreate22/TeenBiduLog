"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ── Data ──────────────────────────────────────────────────────────────────────

const EXTERIOR_COLORS = [
    { id: "gt3-silver", label: "GT Silver Metallic", hex: "#A0A0A0" },
    { id: "guards-red", label: "Guards Red", hex: "#C8001A" },
    { id: "black", label: "Black", hex: "#151515" },
    { id: "white", label: "Carrara White", hex: "#E8E8E8" },
    { id: "racing-yellow", label: "Racing Yellow", hex: "#FFD600" },
    { id: "miami-blue", label: "Miami Blue", hex: "#1C8FE0" },
    { id: "pts-green", label: "PTS Mamba Green", hex: "#3D5C3A" },
    { id: "signal-green", label: "Signal Green", hex: "#3CB340" },
];

const PACKAGES = [
    {
        id: "weissach",
        name: "Weissach Package",
        desc: "Carbon fibre roof, bonnet, front and rear trim. Magnesium wheels. −35 kg.",
        price: 21_456,
        highlight: true,
    },
    {
        id: "pccb",
        name: "Carbon-Ceramic Brakes",
        desc: "410mm PCCB front rotors. Fade-free thermal stability on circuit.",
        price: 12_900,
        highlight: false,
    },
    {
        id: "clubsport",
        name: "Clubsport Package",
        desc: "Roll cage, fire extinguisher, six-point harness. FIA-ready.",
        price: 5_420,
        highlight: false,
    },
    {
        id: "front-axle-lift",
        name: "Front Axle Lift System",
        desc: "Raise the front ride height 30 mm at the push of a button.",
        price: 3_630,
        highlight: false,
    },
];

const WHEELS = [
    { id: "satin-silver", label: "Satin Silver", hex: "#A8A8A8" },
    { id: "satin-black", label: "Satin Black", hex: "#2A2A2A" },
    { id: "gold", label: "PTS Gold", hex: "#C5A028" },
    { id: "white-wheel", label: "Chalk White", hex: "#DCDCDC" },
];

const BASE_PRICE = 229_200;

function fmt(n: number) {
    return "€ " + n.toLocaleString("de-DE");
}

// ── Sub-components ─────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-[#D5001C]" />
            <span
                className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                style={{ fontFamily: "var(--font-rajdhani)" }}
            >
                {children}
            </span>
        </div>
    );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
    return (
        <h2
            className="text-xl font-black uppercase text-white tracking-wide mb-8"
            style={{ fontFamily: "var(--font-orbitron)" }}
        >
            {children}
        </h2>
    );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function ConfigureClient() {
    const [selectedColor, setSelectedColor] = useState(EXTERIOR_COLORS[0].id);
    const [selectedWheel, setSelectedWheel] = useState(WHEELS[0].id);
    const [selectedPackages, setSelectedPackages] = useState<string[]>([]);
    const [submitted, setSubmitted] = useState(false);

    const togglePackage = (id: string) =>
        setSelectedPackages((prev) =>
            prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
        );

    const pkgTotal = selectedPackages.reduce(
        (sum, id) => sum + (PACKAGES.find((p) => p.id === id)?.price ?? 0),
        0
    );
    const totalPrice = BASE_PRICE + pkgTotal;

    const activeColor = EXTERIOR_COLORS.find((c) => c.id === selectedColor)!;

    return (
        <main className="min-h-screen bg-[#0B0D10] pt-[68px]">
            <div className="max-w-[1400px] mx-auto px-6 md:px-16 py-16">

                {/* Page header */}
                <div className="mb-14">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px w-12 bg-[#D5001C]" />
                        <span
                            className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            CONFIGURATOR
                        </span>
                    </div>
                    <h1
                        className="text-[clamp(36px,5vw,72px)] font-black uppercase leading-none tracking-tight text-white"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        BUILD YOUR
                        <br />
                        <span className="text-white/20">911 GT3 RS</span>
                    </h1>
                </div>

                <div className="grid lg:grid-cols-[1fr_340px] gap-12 xl:gap-20">

                    {/* ── LEFT COLUMN ── */}
                    <div className="space-y-16">

                        {/* ─ Visual preview ─ */}
                        <section>
                            <div
                                className="relative w-full h-64 md:h-[400px] border border-white/5 overflow-hidden flex items-center justify-center"
                                style={{ backgroundColor: "#0F1114" }}
                            >
                                {/* Colour swatch backdrop */}
                                <motion.div
                                    className="absolute inset-0"
                                    animate={{ backgroundColor: activeColor.hex + "06" }}
                                    transition={{ duration: 0.6 }}
                                />

                                {/* Car silhouette from our first frame */}
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src="/frames/ezgif-frame-001.jpg"
                                    alt={`Porsche 911 GT3 RS in ${activeColor.label}`}
                                    className="h-full w-full object-contain"
                                    style={{ filter: `hue-rotate(0deg) saturate(0.6)` }}
                                />

                                {/* Colour overlay label */}
                                <div className="absolute bottom-4 left-4">
                                    <p
                                        className="text-[8px] tracking-[0.4em] text-white/30 uppercase mb-1"
                                        style={{ fontFamily: "var(--font-rajdhani)" }}
                                    >
                                        EXTERIOR COLOUR
                                    </p>
                                    <p
                                        className="text-sm font-semibold text-white"
                                        style={{ fontFamily: "var(--font-rajdhani)" }}
                                    >
                                        {activeColor.label}
                                    </p>
                                </div>

                                {/* HUD corners */}
                                <span className="absolute top-0 left-0 w-5 h-5 border-t border-l border-[#D5001C]/40" />
                                <span className="absolute bottom-0 right-0 w-5 h-5 border-b border-r border-[#D5001C]/40" />
                            </div>
                        </section>

                        {/* ─ Exterior colour ─ */}
                        <section>
                            <SectionLabel>STEP 01</SectionLabel>
                            <SectionHeading>EXTERIOR COLOUR</SectionHeading>
                            <div className="flex flex-wrap gap-3">
                                {EXTERIOR_COLORS.map((color) => (
                                    <button
                                        key={color.id}
                                        id={`color-${color.id}`}
                                        onClick={() => setSelectedColor(color.id)}
                                        title={color.label}
                                        className="flex flex-col items-center gap-2 group"
                                    >
                                        <div
                                            className="w-10 h-10 rounded-full transition-all duration-200 border-2"
                                            style={{
                                                backgroundColor: color.hex,
                                                borderColor:
                                                    selectedColor === color.id
                                                        ? "#D5001C"
                                                        : "transparent",
                                                boxShadow:
                                                    selectedColor === color.id
                                                        ? `0 0 0 1px ${color.hex}, 0 0 12px ${color.hex}40`
                                                        : "none",
                                            }}
                                        />
                                        <span
                                            className="text-[7px] tracking-[0.2em] text-white/30 group-hover:text-white/70 transition-colors uppercase max-w-[64px] text-center leading-tight"
                                            style={{ fontFamily: "var(--font-rajdhani)" }}
                                        >
                                            {color.label}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* ─ Wheels ─ */}
                        <section>
                            <SectionLabel>STEP 02</SectionLabel>
                            <SectionHeading>WHEEL FINISH</SectionHeading>
                            <div className="flex flex-wrap gap-3">
                                {WHEELS.map((wheel) => (
                                    <button
                                        key={wheel.id}
                                        id={`wheel-${wheel.id}`}
                                        onClick={() => setSelectedWheel(wheel.id)}
                                        title={wheel.label}
                                        className="flex flex-col items-center gap-2 group"
                                    >
                                        <div
                                            className="w-10 h-10 rounded-full transition-all duration-200 border-2"
                                            style={{
                                                backgroundColor: wheel.hex,
                                                borderColor:
                                                    selectedWheel === wheel.id ? "#D5001C" : "transparent",
                                                boxShadow:
                                                    selectedWheel === wheel.id
                                                        ? `0 0 0 1px ${wheel.hex}`
                                                        : "none",
                                            }}
                                        />
                                        <span
                                            className="text-[7px] tracking-[0.2em] text-white/30 group-hover:text-white/70 transition-colors uppercase max-w-[64px] text-center leading-tight"
                                            style={{ fontFamily: "var(--font-rajdhani)" }}
                                        >
                                            {wheel.label}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </section>

                        {/* ─ Packages ─ */}
                        <section>
                            <SectionLabel>STEP 03</SectionLabel>
                            <SectionHeading>OPTIONAL PACKAGES</SectionHeading>
                            <div className="flex flex-col gap-3">
                                {PACKAGES.map((pkg) => {
                                    const active = selectedPackages.includes(pkg.id);
                                    return (
                                        <motion.div
                                            key={pkg.id}
                                            layout
                                            onClick={() => togglePackage(pkg.id)}
                                            className="flex items-start gap-5 p-5 border cursor-pointer transition-all duration-300"
                                            style={{
                                                borderColor: active ? "rgba(213,0,28,0.4)" : "rgba(255,255,255,0.06)",
                                                backgroundColor: active ? "rgba(213,0,28,0.05)" : "#0F1114",
                                            }}
                                        >
                                            {/* Checkbox */}
                                            <div
                                                className="shrink-0 mt-0.5 w-4 h-4 border transition-all duration-200 flex items-center justify-center"
                                                style={{ borderColor: active ? "#D5001C" : "rgba(255,255,255,0.2)" }}
                                            >
                                                {active && (
                                                    <motion.div
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        className="w-2 h-2 bg-[#D5001C]"
                                                    />
                                                )}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-4 flex-wrap">
                                                    <div className="flex items-center gap-2">
                                                        <p
                                                            className="text-sm font-bold text-white uppercase tracking-wide"
                                                            style={{ fontFamily: "var(--font-orbitron)" }}
                                                        >
                                                            {pkg.name}
                                                        </p>
                                                        {pkg.highlight && (
                                                            <span
                                                                className="text-[7px] tracking-widest text-[#D5001C] border border-[#D5001C]/30 px-1.5 py-0.5 uppercase"
                                                                style={{ fontFamily: "var(--font-rajdhani)" }}
                                                            >
                                                                RECOMMENDED
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p
                                                        className="text-sm font-bold shrink-0"
                                                        style={{
                                                            fontFamily: "var(--font-orbitron)",
                                                            color: active ? "#D5001C" : "rgba(255,255,255,0.5)",
                                                        }}
                                                    >
                                                        +{fmt(pkg.price)}
                                                    </p>
                                                </div>
                                                <p
                                                    className="mt-1 text-[11px] text-white/35 tracking-wide leading-relaxed"
                                                    style={{ fontFamily: "var(--font-rajdhani)" }}
                                                >
                                                    {pkg.desc}
                                                </p>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        </section>
                    </div>

                    {/* ── RIGHT COLUMN: Summary ── */}
                    <div className="lg:sticky lg:top-24 lg:self-start">
                        <div className="border border-white/6 bg-[#0F1114]">
                            {/* Header */}
                            <div className="p-6 border-b border-white/5">
                                <p
                                    className="text-[8px] tracking-[0.5em] text-[#D5001C] uppercase mb-1"
                                    style={{ fontFamily: "var(--font-rajdhani)" }}
                                >
                                    YOUR BUILD
                                </p>
                                <h3
                                    className="text-lg font-black text-white uppercase"
                                    style={{ fontFamily: "var(--font-orbitron)" }}
                                >
                                    911 GT3 RS
                                </h3>
                            </div>

                            {/* Line items */}
                            <div className="p-6 space-y-4">
                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-white/40" style={{ fontFamily: "var(--font-rajdhani)" }}>
                                        Base Price
                                    </span>
                                    <span className="text-xs font-bold text-white" style={{ fontFamily: "var(--font-orbitron)" }}>
                                        {fmt(BASE_PRICE)}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-xs text-white/40" style={{ fontFamily: "var(--font-rajdhani)" }}>
                                        {activeColor.label}
                                    </span>
                                    <span className="text-xs text-white/40" style={{ fontFamily: "var(--font-orbitron)" }}>
                                        Incl.
                                    </span>
                                </div>

                                {selectedPackages.map((id) => {
                                    const pkg = PACKAGES.find((p) => p.id === id)!;
                                    return (
                                        <motion.div
                                            key={id}
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                            exit={{ opacity: 0, height: 0 }}
                                            className="flex justify-between items-center"
                                        >
                                            <span className="text-xs text-white/40 max-w-[160px] leading-snug" style={{ fontFamily: "var(--font-rajdhani)" }}>
                                                {pkg.name}
                                            </span>
                                            <span className="text-xs text-[#D5001C]" style={{ fontFamily: "var(--font-orbitron)" }}>
                                                +{fmt(pkg.price)}
                                            </span>
                                        </motion.div>
                                    );
                                })}

                                <div className="border-t border-white/5 pt-4 mt-4">
                                    <div className="flex justify-between items-baseline">
                                        <span
                                            className="text-[9px] tracking-[0.4em] text-white/30 uppercase"
                                            style={{ fontFamily: "var(--font-rajdhani)" }}
                                        >
                                            TOTAL
                                        </span>
                                        <motion.span
                                            key={totalPrice}
                                            initial={{ opacity: 0, y: -8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-2xl font-black text-white"
                                            style={{ fontFamily: "var(--font-orbitron)" }}
                                        >
                                            {fmt(totalPrice)}
                                        </motion.span>
                                    </div>
                                    <p
                                        className="mt-1 text-[7px] tracking-wider text-white/15 uppercase"
                                        style={{ fontFamily: "var(--font-rajdhani)" }}
                                    >
                                        Price incl. VAT. Delivery excl.
                                    </p>
                                </div>
                            </div>

                            {/* CTA */}
                            <div className="p-6 border-t border-white/5">
                                <AnimatePresence mode="wait">
                                    {!submitted ? (
                                        <motion.button
                                            key="submit"
                                            id="configure-request-btn"
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => setSubmitted(true)}
                                            className="w-full flex items-center justify-center gap-3 py-4 bg-[#D5001C] text-[9px] tracking-[0.35em] uppercase text-white hover:bg-[#B0001A] transition-colors duration-200"
                                            style={{ fontFamily: "var(--font-orbitron)" }}
                                        >
                                            REQUEST THIS BUILD
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </motion.button>
                                    ) : (
                                        <motion.div
                                            key="success"
                                            initial={{ opacity: 0, y: 8 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="text-center py-4"
                                        >
                                            <p
                                                className="text-[10px] tracking-[0.4em] text-[#D5001C] uppercase mb-2"
                                                style={{ fontFamily: "var(--font-rajdhani)" }}
                                            >
                                                RECEIVED
                                            </p>
                                            <p className="text-xs text-white/40" style={{ fontFamily: "var(--font-rajdhani)" }}>
                                                A specialist will contact you within 24 hours.
                                            </p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                <p
                                    className="mt-4 text-center text-[8px] tracking-wider text-white/15 uppercase"
                                    style={{ fontFamily: "var(--font-rajdhani)" }}
                                >
                                    No payment required to configure
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
