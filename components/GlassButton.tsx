"use client";

import React, { useRef, useState } from "react";
import { cn } from "@/lib/utils";

type GlassButtonVariant = "primary" | "secondary";
type GlassButtonSize = "sm" | "md" | "lg";

type BaseProps = {
  variant?: GlassButtonVariant;
  size?: GlassButtonSize;
  className?: string;
  children: React.ReactNode;
};

type AnchorProps = BaseProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

type ButtonProps = BaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

export type GlassButtonProps = AnchorProps | ButtonProps;

const SIZE_CLASSES: Record<GlassButtonSize, string> = {
  sm: "min-h-[40px] px-5 py-2 text-sm",
  md: "min-h-[46px] px-6 py-2.5 text-sm sm:text-[15px]",
  lg: "min-h-[52px] px-7 py-3.5 text-[15px] sm:text-base",
};

function isAnchorProps(props: GlassButtonProps): props is AnchorProps {
  return "href" in props && typeof props.href === "string";
}

export function GlassButton(props: GlassButtonProps) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";

  const containerRef = useRef<HTMLElement | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 50, active: false });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
  };

  const sharedClasses = cn(
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full font-medium tracking-[-0.01em] transition-all duration-300 ease-out select-none",
    "hover:scale-[1.02] active:scale-[0.98]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A6E3D0]",
    SIZE_CLASSES[size],
    variant === "primary"
      ? "bg-[#A6E3D0] text-[#0B0D12] font-semibold border border-white/45 shadow-[inset_0_1px_1px_rgba(255,255,255,0.75),inset_0_-2px_6px_rgba(11,13,18,0.14),0_10px_30px_-10px_rgba(166,227,208,0.45)] hover:bg-[#b8ebdb] hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.85),0_14px_36px_-8px_rgba(166,227,208,0.62)]"
      : "bg-white/[0.06] text-[#F5F5F5] backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_10px_28px_-12px_rgba(0,0,0,0.65)] hover:bg-white/[0.11] hover:border-[#A6E3D0]/45 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.34),0_14px_34px_-10px_rgba(166,227,208,0.22)]",
    props.className
  );

  const glassOverlays = (
    <>
      {/* Top liquid glass specular rim */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-3 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/65 to-transparent opacity-80"
      />
      {/* Pointer-tracked radial refraction highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: pointer.active ? 1 : 0,
          background:
            variant === "primary"
              ? `radial-gradient(120px circle at ${pointer.x}% ${pointer.y}%, rgba(255,255,255,0.55), transparent 65%)`
              : `radial-gradient(140px circle at ${pointer.x}% ${pointer.y}%, rgba(166,227,208,0.24), rgba(182,160,255,0.12) 45%, transparent 72%)`,
        }}
      />
      {/* Subtle diagonal glass sheen sweep */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-4 -left-1/2 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {props.children}
      </span>
    </>
  );

  if (isAnchorProps(props)) {
    const anchorProps = { ...props };
    delete anchorProps.variant;
    delete anchorProps.size;
    delete anchorProps.className;
    delete anchorProps.children;
    return (
      <a
        ref={containerRef as React.RefObject<HTMLAnchorElement>}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className={sharedClasses}
        {...anchorProps}
      >
        {glassOverlays}
      </a>
    );
  }

  const buttonProps = { ...props };
  delete buttonProps.variant;
  delete buttonProps.size;
  delete buttonProps.className;
  delete buttonProps.children;
  delete buttonProps.href;

  return (
    <button
      ref={containerRef as React.RefObject<HTMLButtonElement>}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={sharedClasses}
      {...buttonProps}
    >
      {glassOverlays}
    </button>
  );
}
