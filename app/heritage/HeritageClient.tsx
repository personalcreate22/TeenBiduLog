"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const TIMELINE = [
    {
        year: "1948",
        model: "Porsche 356",
        desc: "Ferry Porsche builds the first Porsche in a Gmünd barn. 35 horsepower. The dream begins.",
        stat: "35 HP",
        statLabel: "Volkswagen-derived flat-four",
    },
    {
        year: "1963",
        model: "Porsche 911",
        desc: "The 911 debuts at Frankfurt. Ferdinand Piëch designs the rear-engine flat-six that will define a century.",
        stat: "130 HP",
        statLabel: "2.0L air-cooled flat-six",
    },
    {
        year: "1973",
        model: "Carrera RS 2.7",
        desc: "The RS 2.7 homologation special. Lightweight. Ducktail spoiler. The mother of all 911s.",
        stat: "210 HP",
        statLabel: "2.7L RS production run",
    },
    {
        year: "1984",
        model: "959",
        desc: "The most advanced road car ever built. Four-wheel drive, twin-turbo, 450 HP. Porsche proves it again.",
        stat: "450 HP",
        statLabel: "Twin-sequential turbo",
    },
    {
        year: "1999",
        model: "996 GT3",
        desc: "The first 'GT3' badge. Track-focused, Metzger engine, 360 HP at 7,200 RPM. A new category is born.",
        stat: "360 HP",
        statLabel: "3.6L Metzger unit",
    },
    {
        year: "2006",
        model: "997 GT3 RS",
        desc: "Orange and black. The RS formula refined — wider body, more downforce, every gram examined.",
        stat: "415 HP",
        statLabel: "Motorsport geometry suspension",
    },
    {
        year: "2018",
        model: "991.2 GT3 RS",
        desc: "520 HP, 9,000 RPM, PDK only. The most powerful NA GT3 RS. The 992 heir is waiting.",
        stat: "520 HP",
        statLabel: "4.0L Mezger-derived unit",
    },
    {
        year: "2022",
        model: "992 GT3 RS",
        desc: "860 kg downforce. 518 HP. Swan-neck rear wing. Active DRS. The track supreme.",
        stat: "860 kg",
        statLabel: "Downforce at Nürburgring",
        highlight: true,
    },
];

const MILESTONES = [
    { value: "70+", label: "Years of Racing" },
    { value: "30,000+", label: "Motorsport Victories" },
    { value: "16", label: "Le Mans Overall Wins" },
    { value: "200+", label: "Championship Titles" },
];

function TimelineItem({
    item,
    idx,
}: {
    item: (typeof TIMELINE)[0];
    idx: number;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "-60px" });
    const isRight = idx % 2 === 0;

    return (
        <div
            ref={ref}
            className={`relative grid md:grid-cols-2 gap-8 md:gap-0 ${isRight ? "" : "md:direction-rtl"}`}
        >
            {/* Center line + dot */}
            <div className="hidden md:flex absolute top-0 bottom-0 left-1/2 -translate-x-1/2 flex-col items-center pointer-events-none">
                <div className="w-px flex-1 bg-white/6" />
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={inView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className={`w-3 h-3 rounded-full border-2 my-2 ${item.highlight
                            ? "border-[#D5001C] bg-[#D5001C]"
                            : "border-white/30 bg-[#0B0D10]"
                        }`}
                />
                <div className="w-px flex-1 bg-white/6" />
            </div>

            {/* Year column */}
            <motion.div
                initial={{ opacity: 0, x: isRight ? -30 : 30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className={`flex flex-col ${isRight ? "md:items-end md:pr-16 md:text-right" : "md:items-start md:pl-16 md:col-start-2"}`}
            >
                <span
                    className={`text-[clamp(40px,6vw,72px)] font-black leading-none tracking-tight mb-2 ${item.highlight ? "text-[#D5001C]" : "text-white/15"
                        }`}
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    {item.year}
                </span>
                <h3
                    className="text-base font-black uppercase text-white tracking-wide mb-3"
                    style={{ fontFamily: "var(--font-orbitron)" }}
                >
                    {item.model}
                </h3>
                <p
                    className="text-sm text-white/40 leading-relaxed tracking-wide max-w-sm"
                    style={{ fontFamily: "var(--font-rajdhani)" }}
                >
                    {item.desc}
                </p>
                <div className={`mt-4 flex flex-col ${isRight ? "md:items-end" : ""}`}>
                    <span
                        className={`text-xl font-black ${item.highlight ? "text-[#D5001C]" : "text-white"}`}
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        {item.stat}
                    </span>
                    <span
                        className="text-[9px] tracking-[0.3em] text-white/25 uppercase"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        {item.statLabel}
                    </span>
                </div>
            </motion.div>

            {/* Empty spacer on opposite side (desktop) */}
            <div className={`hidden md:block ${isRight ? "" : "md:col-start-1 md:row-start-1"}`} />
        </div>
    );
}

export default function HeritageClient() {
    const heroRef = useRef<HTMLDivElement>(null);
    const milesRef = useRef<HTMLDivElement>(null);
    const heroInView = useInView(heroRef, { once: true });
    const milesInView = useInView(milesRef, { once: true, margin: "-60px" });

    return (
        <main className="min-h-screen bg-[#0B0D10] pt-[68px]">

            {/* ── HERO ── */}
            <section className="relative py-28 px-6 md:px-16 overflow-hidden">
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(ellipse at 30% 50%, rgba(213,0,28,0.07) 0%, transparent 60%)",
                    }}
                />
                <div className="absolute inset-0 grid-bg opacity-30" />

                <div ref={heroRef} className="relative max-w-[1400px] mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={heroInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-px w-12 bg-[#D5001C]" />
                            <span
                                className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                PORSCHE MOTORSPORT HERITAGE
                            </span>
                        </div>

                        <h1
                            className="text-[clamp(44px,8vw,110px)] font-black uppercase leading-none tracking-tight text-white max-w-3xl"
                            style={{ fontFamily: "var(--font-orbitron)" }}
                        >
                            DRIVEN
                            <br />
                            <span className="text-white/15">BY</span>
                            <br />
                            OBSESSION
                        </h1>

                        <p
                            className="mt-8 max-w-lg text-sm text-white/40 leading-relaxed tracking-wide"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            Seven decades. One philosophy. Build the car you have always
                            dreamed of driving — then make it faster. The story of Porsche
                            is the story of relentless, joyful engineering.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ── MILESTONES ── */}
            <section className="px-6 md:px-16 py-20 border-y border-white/5">
                <div ref={milesRef} className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5">
                    {MILESTONES.map((m, i) => (
                        <motion.div
                            key={m.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={milesInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className="bg-[#0B0D10] p-8 flex flex-col gap-2"
                        >
                            <span
                                className="text-[clamp(28px,4vw,48px)] font-black text-white leading-none"
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                {m.value}
                            </span>
                            <span
                                className="text-[9px] tracking-[0.4em] text-white/30 uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                {m.label}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* ── TIMELINE ── */}
            <section className="px-6 md:px-16 py-28">
                <div className="max-w-[1200px] mx-auto">
                    <div className="flex items-center gap-4 mb-16">
                        <div className="h-px w-12 bg-[#D5001C]" />
                        <span
                            className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            TIMELINE
                        </span>
                    </div>

                    <div className="flex flex-col gap-20">
                        {TIMELINE.map((item, idx) => (
                            <TimelineItem key={item.year} item={item} idx={idx} />
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
