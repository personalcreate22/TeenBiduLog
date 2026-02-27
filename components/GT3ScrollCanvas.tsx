"use client";

import { useEffect, useRef, useCallback } from "react";
import type { MotionValue } from "framer-motion";

interface GT3ScrollCanvasProps {
    scrollYProgress: MotionValue<number>;
    totalFrames: number;
    imageFolderPath: string;
}

export default function GT3ScrollCanvas({
    scrollYProgress,
    totalFrames,
    imageFolderPath,
}: GT3ScrollCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
    const currentFrameRef = useRef(0);
    const rafRef = useRef<number | null>(null);

    // ── Draw frame with DPR-aware object-fit:contain ──────────────────────────
    const drawFrame = useCallback((index: number) => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const img = imagesRef.current[index];
        if (!img || !img.complete || img.naturalWidth === 0) return;

        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        const dpr = Math.min(window.devicePixelRatio || 1, 2); // cap at 2×
        const cssW = canvas.offsetWidth;
        const cssH = canvas.offsetHeight;
        const needsW = Math.round(cssW * dpr);
        const needsH = Math.round(cssH * dpr);

        if (canvas.width !== needsW || canvas.height !== needsH) {
            canvas.width = needsW;
            canvas.height = needsH;
        }

        ctx.save();
        ctx.scale(dpr, dpr);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";

        // Fill background
        ctx.fillStyle = "#0B0D10";
        ctx.fillRect(0, 0, cssW, cssH);

        // object-fit: contain
        const imgR = img.naturalWidth / img.naturalHeight;
        const canR = cssW / cssH;
        let dw: number, dh: number, dx: number, dy: number;

        if (imgR > canR) {
            dw = cssW;
            dh = cssW / imgR;
            dx = 0;
            dy = (cssH - dh) / 2;
        } else {
            dh = cssH;
            dw = cssH * imgR;
            dx = (cssW - dw) / 2;
            dy = 0;
        }

        ctx.drawImage(img, dx, dy, dw, dh);
        ctx.restore();
    }, []);

    // ── Preload all frames ────────────────────────────────────────────────────
    useEffect(() => {
        imagesRef.current = new Array(totalFrames).fill(null);

        for (let i = 0; i < totalFrames; i++) {
            const img = new Image();
            img.decoding = "async";
            const num = String(i + 1).padStart(3, "0");
            img.src = `${imageFolderPath}/ezgif-frame-${num}.jpg`;

            img.onload = () => {
                imagesRef.current[i] = img;
                // Show first frame as soon as it's ready
                if (i === 0) drawFrame(0);
            };
        }

        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [totalFrames, imageFolderPath, drawFrame]);

    // ── Subscribe to scroll ───────────────────────────────────────────────────
    useEffect(() => {
        const unsub = scrollYProgress.on("change", (p: number) => {
            const idx = Math.max(0, Math.min(totalFrames - 1, Math.round(p * (totalFrames - 1))));
            if (idx === currentFrameRef.current) return;
            currentFrameRef.current = idx;
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = requestAnimationFrame(() => drawFrame(idx));
        });
        return () => {
            unsub();
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, [scrollYProgress, totalFrames, drawFrame]);

    // ── Resize handler ────────────────────────────────────────────────────────
    useEffect(() => {
        const onResize = () => drawFrame(currentFrameRef.current);
        window.addEventListener("resize", onResize, { passive: true });
        return () => window.removeEventListener("resize", onResize);
    }, [drawFrame]);

    return (
        <canvas
            ref={canvasRef}
            id="gt3-canvas"
            className="absolute inset-0 w-full h-full"
            style={{ display: "block" }}
        />
    );
}