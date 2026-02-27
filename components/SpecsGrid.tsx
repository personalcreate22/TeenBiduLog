"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SPECS = [
    { label: "ENGINE", value: "4.0L", sub: "Flat-Six NA", accent: false },
    { label: "POWER", value: "518", sub: "Horsepower", accent: true },
    { label: "TORQUE", value: "465", sub: "Nm @ 6,750 RPM", accent: false },
    { label: "RPM LIMIT", value: "9,000", sub: "Max Engine Speed", accent: true },
    { label: "0–100 KM/H", value: "3.2", sub: "Seconds", accent: false },
    { label: "TOP SPEED", value: "296", sub: "km/h (PDLS+)", accent: false },
    { label: "DOWNFORCE", value: "860", sub: "Kilograms", accent: true },
    { label: "KERB WEIGHT", value: "1,450", sub: "Kilograms", accent: false },
    { label: "GEARBOX", value: "PDK", sub: "7-Speed", accent: false },
];

export default function SpecsGrid() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-80px" });

    return (
        <section id="specs" className="relative py-28 px-6 md:px-16 overflow-hidden">
            <div
                className="absolute inset-0"
                style={{
                    background:
                        "radial-gradient(ellipse at 50% 0%, rgba(213,0,28,0.05) 0%, transparent 70%)",
                }}
            />

            <div ref={ref} className="relative max-w-[1400px] mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-16"
                >
                    <div className="flex items-center gap-4 mb-4">
                        <div className="h-px w-12 bg-[#D5001C]" />
                        <span
                            className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            TECHNICAL SPECIFICATIONS
                        </span>
                    </div>
                    <h2
                        className="text-[clamp(32px,5vw,64px)] font-black uppercase leading-none tracking-tight text-white"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        BY THE
                        <span className="text-white/15"> NUMBERS</span>
                    </h2>
                </motion.div>

                {/* Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-white/4">
                    {SPECS.map((spec, i) => (
                        <motion.div
                            key={spec.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                            className="relative bg-[#0B0D10] p-8 group hover:bg-[rgba(213,0,28,0.03)] transition-colors duration-500"
                        >
                            <div
                                className={`absolute top-0 inset-x-0 h-px transition-all duration-500 ${spec.accent
                                        ? "bg-[rgba(213,0,28,0.4)] group-hover:bg-[#D5001C]"
                                        : "bg-white/5 group-hover:bg-[rgba(213,0,28,0.2)]"
                                    }`}
                            />
                            <p
                                className="text-[7px] tracking-[0.5em] text-white/20 uppercase mb-3"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                {spec.label}
                            </p>
                            <p
                                className={`text-[clamp(24px,3.5vw,40px)] font-black leading-none mb-2 ${spec.accent ? "text-[#D5001C]" : "text-white"
                                    }`}
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                {spec.value}
                            </p>
                            <p
                                className="text-xs tracking-wider text-white/30 uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                {spec.sub}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
