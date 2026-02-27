"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const CARDS = [
    {
        id: "01",
        sub: "WEIGHT REDUCTION",
        title: "Weissach Package",
        desc: "Carbon fibre roof, bonnet, front and rear trim. Magnesium wheels. Every gram interrogated; every component justified.",
        stat: "−35 kg",
        statLabel: "TOTAL MASS REDUCTION",
    },
    {
        id: "02",
        sub: "GEARBOX SYSTEM",
        title: "PDK 7-Speed",
        desc: "Dual-clutch calibrated for circuit demands. Gearshift times measured in milliseconds. The fastest 911 gearbox ever built.",
        stat: "< 80ms",
        statLabel: "SHIFT EXECUTION TIME",
    },
    {
        id: "03",
        sub: "BRAKE SYSTEM",
        title: "Carbon-Ceramic PCCB",
        desc: "410 mm front PCCB rotors. Ceramic composite at the thermal limit. From pit lane to Eau Rouge without fade.",
        stat: "410mm",
        statLabel: "FRONT ROTOR DIAMETER",
    },
];

export default function Engineering() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="engineering" className="relative py-28 px-6 md:px-16 overflow-hidden">
            <div className="absolute left-0 inset-y-0 w-px bg-gradient-to-b from-transparent via-[rgba(213,0,28,0.25)] to-transparent" />

            <div ref={ref} className="relative max-w-[1400px] mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-20 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
                >
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-px w-12 bg-[#D5001C]" />
                            <span
                                className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                MOTORSPORT ENGINEERING
                            </span>
                        </div>
                        <h2
                            className="text-[clamp(32px,5vw,64px)] font-black uppercase leading-none tracking-tight text-white"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            ENGINEERED
                            <br />
                            <span className="text-white/15">WITHOUT</span>
                            <br />
                            COMPROMISE
                        </h2>
                    </div>
                    <p
                        className="lg:max-w-xs text-sm text-white/40 leading-relaxed tracking-wide"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        Every component traces its lineage to Porsche Motorsport.
                        Nothing is decorative. Everything is measured.
                    </p>
                </motion.div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-px bg-white/4">
                    {CARDS.map((card, i) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                            className="relative bg-[#0B0D10] p-8 group hover:bg-[rgba(31,31,31,0.8)] transition-all duration-500 overflow-hidden"
                        >
                            {/* Background ghost number */}
                            <span
                                className="absolute top-4 right-5 text-7xl font-black text-white/[0.025] select-none pointer-events-none leading-none"
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                {card.id}
                            </span>

                            {/* Hover glow */}
                            <div
                                className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                                style={{
                                    background:
                                        "radial-gradient(ellipse at 0% 0%, rgba(213,0,28,0.06) 0%, transparent 60%)",
                                }}
                            />

                            <div className="relative">
                                <p
                                    className="text-[7px] tracking-[0.6em] text-[#D5001C]/60 uppercase mb-3"
                                    style={{ fontFamily: "var(--font-rajdhani)" }}
                                >
                                    {card.sub}
                                </p>
                                <h3
                                    className="text-xl font-black uppercase tracking-wide text-white mb-4"
                                    style={{ fontFamily: "var(--font-orbitron)" }}
                                >
                                    {card.title}
                                </h3>
                                <p
                                    className="text-sm text-white/40 leading-relaxed tracking-wide mb-8"
                                    style={{ fontFamily: "var(--font-rajdhani)" }}
                                >
                                    {card.desc}
                                </p>

                                <div className="border-t border-white/5 pt-6">
                                    <p
                                        className="text-3xl font-black text-[#D5001C] mb-1"
                                        style={{ fontFamily: "var(--font-orbitron)" }}
                                    >
                                        {card.stat}
                                    </p>
                                    <p
                                        className="text-[8px] tracking-[0.5em] text-white/20 uppercase"
                                        style={{ fontFamily: "var(--font-rajdhani)" }}
                                    >
                                        {card.statLabel}
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
