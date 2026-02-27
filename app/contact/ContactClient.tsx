"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const INTERESTS = ["911 GT3 RS", "911 GT3", "911 Turbo S", "Taycan", "Panamera", "Cayenne", "Test Drive", "General Enquiry"];

const CENTRES = [
    { city: "Stuttgart", address: "Porscheplatz 1, 70435 Stuttgart", phone: "+49 711 911 0" },
    { city: "London", address: "Bruton Place, Mayfair, London W1J 6QB", phone: "+44 20 7493 8555" },
    { city: "Dubai", address: "Sheikh Zayed Rd, Al Quoz, Dubai", phone: "+971 4 333 2340" },
    { city: "Mumbai", address: "Pedder Road, Mumbai, Maharashtra", phone: "+91 22 2354 9000" },
];

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
    return (
        <label
            htmlFor={htmlFor}
            className="block text-[8px] tracking-[0.5em] text-white/30 uppercase mb-2"
            style={{ fontFamily: "var(--font-rajdhani)" }}
        >
            {children}
        </label>
    );
}

function Input({ id, type = "text", placeholder, required }: {
    id: string; type?: string; placeholder: string; required?: boolean;
}) {
    return (
        <input
            id={id}
            type={type}
            placeholder={placeholder}
            required={required}
            className="w-full bg-transparent border border-white/10 px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#D5001C] transition-colors duration-200"
            style={{ fontFamily: "var(--font-rajdhani)" }}
        />
    );
}

export default function ContactClient() {
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [submitted, setSubmitted] = useState(false);

    const toggleInterest = (i: string) =>
        setSelectedInterests((prev) =>
            prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
        );

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <main className="min-h-screen bg-[#0B0D10] pt-[68px]">
            <div className="max-w-[1400px] mx-auto px-6 md:px-16 py-20">

                {/* Header */}
                <div className="mb-16">
                    <div className="flex items-center gap-4 mb-5">
                        <div className="h-px w-12 bg-[#D5001C]" />
                        <span
                            className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                            style={{ fontFamily: "var(--font-rajdhani)" }}
                        >
                            GET IN TOUCH
                        </span>
                    </div>
                    <h1
                        className="text-[clamp(36px,5vw,80px)] font-black uppercase leading-none tracking-tight text-white"
                        style={{ fontFamily: "var(--font-orbitron)" }}
                    >
                        SPEAK WITH
                        <br />
                        <span className="text-white/20">A SPECIALIST</span>
                    </h1>
                    <p
                        className="mt-6 max-w-md text-sm text-white/40 leading-relaxed tracking-wide"
                        style={{ fontFamily: "var(--font-rajdhani)" }}
                    >
                        Whether you want to configure your GT3 RS, schedule a track day, or simply
                        learn more — our specialists are ready.
                    </p>
                </div>

                <div className="grid lg:grid-cols-[1fr_380px] gap-16 xl:gap-24">

                    {/* ── FORM ── */}
                    <div>
                        <AnimatePresence mode="wait">
                            {!submitted ? (
                                <motion.form
                                    key="form"
                                    onSubmit={handleSubmit}
                                    className="space-y-8"
                                    initial={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.4 }}
                                >
                                    {/* Name row */}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="first-name">FIRST NAME</Label>
                                            <Input id="first-name" placeholder="Max" required />
                                        </div>
                                        <div>
                                            <Label htmlFor="last-name">LAST NAME</Label>
                                            <Input id="last-name" placeholder="Verstappen" required />
                                        </div>
                                    </div>

                                    {/* Contact row */}
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="email">EMAIL ADDRESS</Label>
                                            <Input id="email" type="email" placeholder="you@example.com" required />
                                        </div>
                                        <div>
                                            <Label htmlFor="phone">PHONE (OPTIONAL)</Label>
                                            <Input id="phone" type="tel" placeholder="+91 98xxx xxxxx" />
                                        </div>
                                    </div>

                                    {/* Interest chips */}
                                    <div>
                                        <Label htmlFor="interest">AREA OF INTEREST</Label>
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {INTERESTS.map((interest) => {
                                                const active = selectedInterests.includes(interest);
                                                return (
                                                    <button
                                                        key={interest}
                                                        type="button"
                                                        id={`interest-${interest.toLowerCase().replace(/\s+/g, "-")}`}
                                                        onClick={() => toggleInterest(interest)}
                                                        className="px-4 py-2 text-[9px] tracking-[0.25em] uppercase transition-all duration-200 border"
                                                        style={{
                                                            fontFamily: "var(--font-rajdhani)",
                                                            borderColor: active ? "#D5001C" : "rgba(255,255,255,0.1)",
                                                            color: active ? "white" : "rgba(255,255,255,0.35)",
                                                            backgroundColor: active ? "rgba(213,0,28,0.12)" : "transparent",
                                                        }}
                                                    >
                                                        {interest}
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div>
                                        <Label htmlFor="message">MESSAGE</Label>
                                        <textarea
                                            id="message"
                                            rows={5}
                                            placeholder="Tell us how we can help..."
                                            className="w-full bg-transparent border border-white/10 px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-[#D5001C] transition-colors duration-200 resize-none"
                                            style={{ fontFamily: "var(--font-rajdhani)" }}
                                        />
                                    </div>

                                    {/* Consent */}
                                    <div className="flex items-start gap-3">
                                        <input
                                            id="consent"
                                            type="checkbox"
                                            required
                                            className="mt-1 shrink-0 accent-[#D5001C]"
                                        />
                                        <label
                                            htmlFor="consent"
                                            className="text-xs text-white/30 leading-relaxed"
                                            style={{ fontFamily: "var(--font-rajdhani)" }}
                                        >
                                            I agree to Porsche AG processing my data in accordance with the
                                            Privacy Policy to handle this enquiry.
                                        </label>
                                    </div>

                                    {/* Submit */}
                                    <motion.button
                                        id="contact-submit-btn"
                                        type="submit"
                                        whileTap={{ scale: 0.98 }}
                                        className="flex items-center gap-3 px-10 py-4 bg-[#D5001C] text-[9px] tracking-[0.35em] uppercase text-white hover:bg-[#B0001A] transition-colors duration-200"
                                        style={{ fontFamily: "var(--font-orbitron)" }}
                                    >
                                        SEND ENQUIRY
                                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </motion.button>
                                </motion.form>
                            ) : (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                                    className="py-20 flex flex-col gap-5"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 border border-[#D5001C]/40 flex items-center justify-center">
                                            <svg className="w-5 h-5 text-[#D5001C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p
                                                className="text-[9px] tracking-[0.5em] text-[#D5001C] uppercase mb-1"
                                                style={{ fontFamily: "var(--font-rajdhani)" }}
                                            >
                                                ENQUIRY RECEIVED
                                            </p>
                                            <h2
                                                className="text-2xl font-black text-white uppercase"
                                                style={{ fontFamily: "var(--font-orbitron)" }}
                                            >
                                                We&apos;ll be in touch
                                            </h2>
                                        </div>
                                    </div>
                                    <p className="text-sm text-white/40 leading-relaxed max-w-md" style={{ fontFamily: "var(--font-rajdhani)" }}>
                                        A Porsche specialist will respond within 24 hours. In the meantime,
                                        explore our full model lineup or start configuring your ideal GT3 RS.
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* ── CENTRES PANEL ── */}
                    <div>
                        <div className="flex items-center gap-3 mb-8">
                            <div className="h-px w-8 bg-[#D5001C]" />
                            <span
                                className="text-[8px] tracking-[0.6em] text-[#D5001C] uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                PORSCHE CENTRES
                            </span>
                        </div>

                        <div className="flex flex-col gap-px bg-white/5">
                            {CENTRES.map((centre) => (
                                <div key={centre.city} className="bg-[#0B0D10] p-6 hover:bg-[#0F1114] transition-colors duration-200">
                                    <h3
                                        className="text-base font-black text-white uppercase tracking-wide mb-2"
                                        style={{ fontFamily: "var(--font-orbitron)" }}
                                    >
                                        {centre.city}
                                    </h3>
                                    <p
                                        className="text-xs text-white/35 tracking-wide mb-3 leading-relaxed"
                                        style={{ fontFamily: "var(--font-rajdhani)" }}
                                    >
                                        {centre.address}
                                    </p>
                                    <a
                                        href={`tel:${centre.phone.replace(/\s/g, "")}`}
                                        className="text-[9px] tracking-[0.3em] text-[#D5001C]/70 hover:text-[#D5001C] transition-colors duration-200 uppercase"
                                        style={{ fontFamily: "var(--font-rajdhani)" }}
                                    >
                                        {centre.phone}
                                    </a>
                                </div>
                            ))}
                        </div>

                        {/* Emergency / quick contact */}
                        <div className="mt-8 p-6 border border-[#D5001C]/15 bg-[rgba(213,0,28,0.04)]">
                            <p
                                className="text-[8px] tracking-[0.5em] text-[#D5001C] uppercase mb-3"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                PORSCHE GLOBAL HOTLINE
                            </p>
                            <p
                                className="text-xl font-black text-white mb-1"
                                style={{ fontFamily: "var(--font-orbitron)" }}
                            >
                                +49 800 356 911 0
                            </p>
                            <p
                                className="text-[9px] tracking-wider text-white/25 uppercase"
                                style={{ fontFamily: "var(--font-rajdhani)" }}
                            >
                                Mon – Fri  08:00 – 20:00 CET
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
