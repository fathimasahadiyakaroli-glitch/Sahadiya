"use client";

import React, { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";

type FlutedPrismImageProps = {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
};

function subscribeInteractive(callback: () => void) {
  const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
  const finePointerMq = window.matchMedia("(pointer: fine)");
  reducedMotionMq.addEventListener("change", callback);
  finePointerMq.addEventListener("change", callback);
  return () => {
    reducedMotionMq.removeEventListener("change", callback);
    finePointerMq.removeEventListener("change", callback);
  };
}

function getInteractiveSnapshot() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  return !reducedMotion && finePointer;
}

function getServerInteractiveSnapshot() {
  return false;
}

export function FlutedPrismImage({
  src,
  alt,
  caption = "Fathima Sahadiya",
  subcaption = "Malappuram, Kerala",
}: FlutedPrismImageProps) {
  const filterId = useId().replace(/:/g, "");
  const frameRef = useRef<HTMLDivElement | null>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement | null>(null);
  const turbRef = useRef<SVGFETurbulenceElement | null>(null);
  const animState = useRef({
    hovered: false,
    targetX: 0.5,
    targetY: 0.5,
    currentX: 0.5,
    currentY: 0.5,
    currentScale: 0,
    rafId: 0 as number | 0,
  });

  const isInteractive = useSyncExternalStore(
    subscribeInteractive,
    getInteractiveSnapshot,
    getServerInteractiveSnapshot
  );
  const [hoverActive, setHoverActive] = useState(false);
  const [coords, setCoords] = useState({ x: 50, y: 50, tiltX: 0, tiltY: 0 });

  useEffect(() => {
    const state = animState.current;
    return () => {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = 0;
      }
    };
  }, []);

  const startLoop = () => {
    if (!isInteractive || animState.current.rafId) return;
    const step = () => {
      const state = animState.current;
      state.currentX += (state.targetX - state.currentX) * 0.12;
      state.currentY += (state.targetY - state.currentY) * 0.12;

      const targetDisp = state.hovered ? 12 : 0;
      state.currentScale += (targetDisp - state.currentScale) * 0.12;

      if (dispRef.current) {
        dispRef.current.setAttribute("scale", state.currentScale.toFixed(2));
      }
      if (turbRef.current && state.hovered) {
        const freqX = (0.02 + state.currentX * 0.012).toFixed(4);
        const freqY = (0.003 + state.currentY * 0.004).toFixed(4);
        turbRef.current.setAttribute("baseFrequency", `${freqX} ${freqY}`);
      }

      if (
        state.hovered ||
        state.currentScale > 0.15 ||
        Math.abs(state.targetX - state.currentX) > 0.002
      ) {
        state.rafId = requestAnimationFrame(step);
      } else {
        state.rafId = 0;
        if (dispRef.current) dispRef.current.setAttribute("scale", "0");
      }
    };
    animState.current.rafId = requestAnimationFrame(step);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteractive || e.pointerType !== "mouse") return;
    animState.current.hovered = true;
    setHoverActive(true);
    startLoop();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isInteractive || e.pointerType !== "mouse" || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const nx = Math.min(Math.max((e.clientX - rect.left) / rect.width, 0), 1);
    const ny = Math.min(Math.max((e.clientY - rect.top) / rect.height, 0), 1);

    animState.current.targetX = nx;
    animState.current.targetY = ny;

    const tiltY = (nx - 0.5) * 6;
    const tiltX = (0.5 - ny) * 6;

    setCoords({
      x: nx * 100,
      y: ny * 100,
      tiltX,
      tiltY,
    });
    startLoop();
  };

  const handlePointerLeave = () => {
    animState.current.hovered = false;
    animState.current.targetX = 0.5;
    animState.current.targetY = 0.5;
    setHoverActive(false);
    setCoords({ x: 50, y: 50, tiltX: 0, tiltY: 0 });
    startLoop();
  };

  return (
    <div
      ref={frameRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative mx-auto w-full max-w-[440px] lg:max-w-[480px]"
      style={{ perspective: "1200px" }}
    >
      {/* Hidden SVG Optical Prism Filter */}
      {isInteractive && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter
              id={`fluted-prism-${filterId}`}
              x="-5%"
              y="-5%"
              width="110%"
              height="110%"
            >
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0.022 0.004"
                numOctaves="2"
                seed="7"
                result="noise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>
      )}

      {/* Ambient halo behind frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[36px] bg-gradient-to-tr from-[#A6E3D0]/15 via-transparent to-[#B6A0FF]/15 opacity-70 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Dimensional 3D Prism Frame */}
      <div
        className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#06070A] shadow-[0_28px_70px_-18px_rgba(0,0,0,0.85)] transition-transform duration-300 ease-out active:scale-[0.99]"
        style={{
          transform: isInteractive
            ? `rotateX(${coords.tiltX}deg) rotateY(${coords.tiltY}deg)`
            : undefined,
        }}
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#06070A]">
          {/* Soft editorial top studio backdrop glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_26%,rgba(166,227,208,0.11),rgba(182,160,255,0.05)_42%,transparent_72%)]"
          />
          {/* Primary Portrait Image with optional subtle SVG optical displacement */}
          <div
            className="relative h-full w-full transition-transform duration-500 ease-out"
            style={{
              filter: isInteractive ? `url(#fluted-prism-${filterId})` : undefined,
              transform: hoverActive
                ? `scale(1.035) translate3d(${(coords.x - 50) * -0.14}px, ${(coords.y - 50) * -0.14}px, 0)`
                : "scale(1.01)",
            }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority
              sizes="(max-width: 768px) 92vw, (max-width: 1200px) 44vw, 480px"
              className="object-cover object-top"
            />
          </div>

          {/* Fluted Glass Vertical Ribbing Layer (subtle perimeter + cursor-reactive refraction) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: hoverActive ? 0.78 : 0.24,
              backgroundImage:
                "repeating-linear-gradient(90deg, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.09) 1px, rgba(11,13,18,0.22) 2px, rgba(166,227,208,0.05) 8px, rgba(182,160,255,0.04) 14px, transparent 18px)",
              backgroundSize: "18px 100%",
              maskImage: hoverActive
                ? `radial-gradient(240px circle at ${coords.x}% ${coords.y}%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.22) 100%)`
                : "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.05) 22%, rgba(0,0,0,0.05) 78%, rgba(0,0,0,0.75) 100%)",
              WebkitMaskImage: hoverActive
                ? `radial-gradient(240px circle at ${coords.x}% ${coords.y}%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.45) 50%, rgba(0,0,0,0.22) 100%)`
                : "linear-gradient(90deg, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.05) 22%, rgba(0,0,0,0.05) 78%, rgba(0,0,0,0.75) 100%)",
            }}
          />

          {/* Chromatic Prism Dispersion Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-screen transition-opacity duration-500"
            style={{
              opacity: hoverActive ? 0.65 : 0.12,
              background: `radial-gradient(260px circle at ${coords.x}% ${coords.y}%, rgba(166,227,208,0.28), rgba(182,160,255,0.16) 45%, transparent 72%)`,
            }}
          />

          {/* Editorial Vignette & Caption Bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0B0D12] via-[#0B0D12]/65 to-transparent"
          />

          <div className="pointer-events-none absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 rounded-2xl border border-white/10 bg-[#0B0D12]/65 px-4 py-3 backdrop-blur-md">
            <div>
              <p className="font-heading text-sm font-semibold tracking-tight text-[#F5F5F5]">
                {caption}
              </p>
              <p className="text-xs text-[#A3AAB5]">{subcaption}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#A6E3D0]/30 bg-[#A6E3D0]/10 px-2.5 py-1 text-[11px] font-medium text-[#A6E3D0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#A6E3D0]" />
              Strategist
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
