"use client";

import { useState, useEffect } from "react";
import type { MotionValue } from "framer-motion";
import { motion, AnimatePresence, useTransform } from "framer-motion";

interface GT3ExperienceProps {
    scrollYProgress: MotionValue<number>;
}

// ── Tiny helpers ─────────────────────────────────────────────────────────────

function PingDot() {
    return (
        <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D5001C] opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D5001C]" />
        </span>
    );
}

function HudLabel({ children }: { children: React.ReactNode }) {
    return (
        <span
            className="text-[8px] tracking-[0.5em] text-white/25 uppercase"
            style={{ fontFamily: "var(--font-rajdhani)" }}
        >
            {children}
        </span>
    );
}

interface SpecBlockProps {
    label: string;
    value: string;
    unit?: string;
}

function SpecBlock({ label, value, unit }: SpecBlockProps) {
    return (
        <div className="flex flex-col gap-1">
            <HudLabel>{label}</HudLabel>
            <div className="flex items-baseline gap-1.5">
                <span
                    className="text-3xl font-black text-white leading-none tabular-nums"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    {value}
                </span>
                {unit && (
                    <span
                        className="text-[9px] font-bold tracking-widest text-[#D5001C] uppercase"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        {unit}
                    </span>
                )}
            </div>
        </div>
    );
}

// ── Phase content ─────────────────────────────────────────────────────────────

function Phase1() {
    return (
        <div className="absolute inset-0 flex flex-col justify-end pb-20 px-6 md:px-16">
            {/* Classification */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-start gap-3 mb-6"
            >
                <div className="w-[2px] h-14 bg-[#D5001C] mt-1 shrink-0" />
                <div>
                    <p
                        className="text-[9px] tracking-[0.55em] text-[#D5001C] uppercase mb-1"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        PORSCHE AG / 992.2 SERIES
                    </p>
                    <p
                        className="text-[9px] tracking-[0.3em] text-white/30 uppercase"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        CLASSIFICATION: TRACK-SUPREME
                    </p>
                </div>
            </motion.div>

            {/* Title */}
            <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-[clamp(52px,9vw,120px)] font-black uppercase leading-[0.88] tracking-[-2px] text-white mb-4"
                style={{ fontFamily: "var(--font-orbitron)" }}
            >
                911
                <br />
                <span className="text-[#D5001C]">GT3 RS</span>
            </motion.h1>

            {/* Tagline */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-sm tracking-[0.35em] text-white/50 uppercase mb-8"
                style={{ fontFamily: "var(--font-rajdhani)" }}
            >
                Track-Bred Precision
            </motion.p>

            {/* Divider */}
            <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="origin-left h-px w-40 bg-[#D5001C]/40 mb-8"
            />

            {/* Price + CTA */}
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
            >
                <div>
                    <p
                        className="text-[8px] tracking-[0.5em] text-white/25 uppercase mb-1"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        STARTING PRICE (EUR)
                    </p>
                    <p
                        className="text-2xl font-bold text-white tracking-wide"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        € 229,200
                    </p>
                </div>

                <div
                    className="pointer-events-auto relative group flex items-center gap-3 px-7 py-3.5 border border-[#D5001C] text-[10px] tracking-[0.25em] uppercase text-white overflow-hidden cursor-pointer"
                    id="hero-configure-cta"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                    role="button"
                    tabIndex={0}
                    onClick={() => (window.location.href = "/configure")}
                    onKeyDown={(e) => e.key === "Enter" && (window.location.href = "/configure")}
                >
                    <span className="absolute inset-0 bg-[#D5001C] -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-out" />
                    <span className="relative z-10">CONFIGURE YOUR RS</span>
                    <svg className="relative z-10 w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                </div>
            </motion.div>

            {/* Right mini-specs */}
            <div className="absolute right-6 md:right-16 bottom-20 flex flex-col items-end gap-4">
                {[
                    { v: "518", u: "HP" },
                    { v: "9,000", u: "RPM" },
                    { v: "4.0L", u: "NA" },
                ].map((s) => (
                    <div key={s.u} className="flex flex-col items-end">
                        <span
                            className="text-2xl font-black text-white leading-none"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            {s.v}
                        </span>
                        <span
                            className="text-[8px] tracking-[0.4em] text-[#D5001C] uppercase"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            {s.u}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function Phase2() {
    return (
        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-16">
            {/* Label */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 mb-8"
            >
                <div className="h-px w-8 bg-[#D5001C]" />
                <HudLabel>PHASE 02 / 03 — AERODYNAMICS</HudLabel>
            </motion.div>

            {/* Title */}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-[clamp(40px,7vw,96px)] font-black uppercase leading-none tracking-tight text-white mb-10"
                style={{ fontFamily: "var(--font-orbitron)" }}
            >
                AERO
                <span className="block text-white/15 text-[0.45em] tracking-[0.25em] mt-1">DYNAMICS</span>
            </motion.h2>

            {/* Feature list */}
            <div className="flex flex-col gap-5 max-w-sm">
                {[
                    { n: "01", s: "Swan-Neck Rear Wing", d: "Double-element carbon fiber with DRS capability" },
                    { n: "02", s: "860 kg Downforce", d: "Peak load at 285 km/h on circuit configuration" },
                    { n: "03", s: "Active DRS System", d: "Dual-position drag reduction on rear wing" },
                ].map((item, i) => (
                    <motion.div
                        key={item.n}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="flex gap-4 items-start border-b border-white/5 pb-5"
                    >
                        <span
                            className="text-[9px] text-[#D5001C]/50 tracking-widest mt-0.5 shrink-0"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            {item.n}
                        </span>
                        <div>
                            <p
                                className="text-sm font-semibold tracking-[0.15em] text-white uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                {item.s}
                            </p>
                            <p
                                className="text-[10px] tracking-wider text-white/30 mt-1"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                {item.d}
                            </p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Right: downforce bar */}
            <div className="absolute right-6 md:right-16 top-1/2 -translate-y-1/2 flex flex-col items-center gap-3">
                <HudLabel>DOWNFORCE</HudLabel>
                <div className="relative h-36 w-px bg-white/5">
                    <motion.div
                        className="absolute bottom-0 left-0 w-full bg-[#D5001C]"
                        initial={{ height: "0%" }}
                        animate={{ height: "100%" }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                </div>
                <span
                    className="text-2xl font-black text-white"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    860
                </span>
                <span
                    className="text-[8px] tracking-[0.4em] text-[#D5001C] uppercase"
                    style={{ fontFamily: "var(--font-rajdhani)" }}
                >
                    KG
                </span>
            </div>
        </div>
    );
}

function Phase3() {
    return (
        <div className="absolute inset-0 flex flex-col justify-end pb-20 px-6 md:px-16">
            {/* Label */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 mb-5"
            >
                <div className="h-px w-8 bg-[#D5001C]" />
                <HudLabel>PHASE 03 / 03 — POWERTRAIN</HudLabel>
            </motion.div>

            {/* Engine title */}
            <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="text-[clamp(26px,4vw,52px)] font-black uppercase leading-tight tracking-wide text-white mb-8"
                style={{ fontFamily: "var(--font-orbitron)" }}
            >
                4.0L NATURALLY
                <br />
                <span className="text-white/25">ASPIRATED</span>
                <br />
                FLAT-SIX
            </motion.h2>

            {/* Right: spec panel */}
            <div className="absolute right-6 md:right-16 bottom-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="relative p-6 border border-[#D5001C]/20 bg-[rgba(11,13,16,0.8)] backdrop-blur-md min-w-[200px]"
                >
                    {/* HUD corners */}
                    <span className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#D5001C]" />
                    <span className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#D5001C]" />

                    <div className="flex flex-col gap-5 text-right">
                        <SpecBlock label="POWER OUTPUT" value="518" unit="HP" />
                        <div className="h-px bg-white/5" />
                        <SpecBlock label="ENGINE SPEED" value="9,000" unit="RPM" />
                        <div className="h-px bg-white/5" />
                        <SpecBlock label="0–100 KM/H" value="3.2" unit="SEC" />
                    </div>
                </motion.div>
                <p
                    className="mt-2 text-[8px] tracking-[0.35em] text-white/20 uppercase text-right"
                    style={{ fontFamily: "var(--font-rajdhani)" }}
                >
                    PDK 7-SPD / RWD
                </p>
            </div>
        </div>
    );
}

// ── Main component ────────────────────────────────────────────────────────────

export default function GT3Experience({ scrollYProgress }: GT3ExperienceProps) {
    const [phase, setPhase] = useState<1 | 2 | 3>(1);
    const [progress, setProgress] = useState(0);

    // Track scroll progress for HUD counter & phase
    useEffect(() => {
        const unsub = scrollYProgress.on("change", (p) => {
            setProgress(Math.round(p * 100));
            if (p < 0.33) setPhase(1);
            else if (p < 0.66) setPhase(2);
            else setPhase(3);
        });
        return () => unsub();
    }, [scrollYProgress]);

    // Frame counter display
    const frameNum = Math.min(240, Math.round(progress * 2.4));

    // Derived from scrollYProgress for progress bar (using useTransform)
    const barWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    const phaseVariants = {
        hidden: { opacity: 0, y: 16, filter: "blur(6px)" },
        visible: { opacity: 1, y: 0, filter: "blur(0px)" },
        exit: { opacity: 0, y: -16, filter: "blur(6px)" },
    };
    const phaseTrans = { duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">

            {/* Dark vignette */}
            <div className="absolute inset-0 vignette" />

            {/* Subtle grid */}
            <div className="absolute inset-0 opacity-20 grid-bg" />

            {/* ── TOP HUD BAR ── */}
            <div className="absolute top-[68px] inset-x-0 flex items-start justify-between px-6 md:px-16 pt-5">
                {/* Left */}
                <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                        <PingDot />
                        <span
                            className="text-[8px] tracking-[0.5em] text-[#D5001C]/70 uppercase"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            LIVE SYSTEM
                        </span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="h-px w-12 bg-[#D5001C]/40" />
                        <span
                            className="text-[8px] tracking-[0.35em] text-white/20 uppercase"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            MOTORSPORT STUDIO
                        </span>
                        <div className="h-px w-12 bg-[#D5001C]/20" />
                    </div>
                </div>

                {/* Right: sequence counter + progress */}
                <div className="flex flex-col items-end gap-2">
                    <span
                        className="text-[8px] tracking-[0.45em] text-white/25 uppercase"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        SEQ {String(frameNum).padStart(3, "0")} / 240
                    </span>
                    <div className="w-32 h-px bg-white/8 relative overflow-hidden">
                        <motion.div
                            className="absolute inset-y-0 left-0 bg-[#D5001C]"
                            style={{ width: barWidth }}
                        />
                    </div>
                </div>
            </div>

            {/* ── SCROLL PHASES ── */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={`phase-${phase}`}
                    variants={phaseVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    transition={phaseTrans}
                    className="absolute inset-0"
                >
                    {phase === 1 && <Phase1 />}
                    {phase === 2 && <Phase2 />}
                    {phase === 3 && <Phase3 />}
                </motion.div>
            </AnimatePresence>

            {/* ── SCROLL CUE ── */}
            <AnimatePresence>
                {progress < 5 && (
                    <motion.div
                        key="scroll-cue"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: 1.5, duration: 0.6 }}
                        className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    >
                        <span
                            className="text-[8px] tracking-[0.5em] text-white/25 uppercase"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            SCROLL
                        </span>
                        <motion.div
                            className="w-px h-8 bg-gradient-to-b from-[#D5001C]/60 to-transparent"
                            animate={{ scaleY: [1, 0.4, 1] }}
                            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* ── BOTTOM LINE ── */}
            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#D5001C]/30 to-transparent" />
        </div>
    );
}