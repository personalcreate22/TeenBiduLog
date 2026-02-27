"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import GT3ScrollCanvas from "@/components/GT3ScrollCanvas";
import GT3Experience from "@/components/GT3Experience";
import SpecsGrid from "@/components/SpecsGrid";
import Engineering from "@/components/Engineering";

const TOTAL_FRAMES = 240;

export default function HomePage() {
  const containerRef = useRef<HTMLElement>(null);

  // Single master scroll — prevents any desync between canvas & HUD
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <main className="bg-[#0B0D10]">

      {/* ─────────────────────────────────────────────────────────────────────
          SCROLLYTELLING SECTION  (600 vh)
          The sticky inner container keeps the canvas+HUD locked to the
          viewport while the parent scrolls — this is what drives the frames.
      ──────────────────────────────────────────────────────────────────────── */}
      <section
        ref={containerRef}
        className="relative h-[600vh]"
        aria-label="Porsche 911 GT3 RS experience"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          {/* Canvas renders scroll-synced frames */}
          <GT3ScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={TOTAL_FRAMES}
            imageFolderPath="/frames"
          />

          {/* HUD overlay with phase transitions */}
          <GT3Experience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────────────
          BELOW-THE-FOLD  (normal document flow)
      ──────────────────────────────────────────────────────────────────────── */}
      <div className="relative bg-[#0B0D10]">
        <SpecsGrid />
        <Engineering />
      </div>
    </main>
  );
}