
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

export interface IsometricGridBackdropProps {
  /** Subtle angled -16deg Blue Prism Ray beam accent behind the lattice. */
  showPrismRay?: boolean;
  className?: string;
}

/**
 * Prisma-inspired interactive isometric geometric lattice backdrop.
 * Renders architectural isometric cubes in CCC-17 Official Blue tones
 * with a cursor-tracking optical spotlight.
 */
export const IsometricGridBackdrop: React.FC<IsometricGridBackdropProps> = ({
  showPrismRay = true,
  className = "",
}) => {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [pointer, setPointer] = useState({
    x: 50,
    y: 28,
    active: false,
  });

  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handleMove = (event: MouseEvent) => {
      const element = containerRef.current;
      if (!element) return;

      const rect = element.getBoundingClientRect();

      const isInside =
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom &&
        event.clientX >= rect.left &&
        event.clientX <= rect.right;

      if (isInside) {
        const x = ((event.clientX - rect.left) / rect.width) * 100;
        const y = ((event.clientY - rect.top) / rect.height) * 100;

        setPointer({ x, y, active: true });
      } else {
        setPointer((previous) =>
          previous.active
            ? { ...previous, active: false }
            : previous
        );
      }
    };

    window.addEventListener("mousemove", handleMove, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", handleMove);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none bg-gradient-to-b from-k360-navy/50 via-k360-obsidian to-k360-obsidian ${className}`}
    >
      {/* Hero Sky Backdrop Image with Fallback */}
      {!photoFailed && (
        <img
          src="/images/hero_kreators_sky_1795265749429.jpg"
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setPhotoFailed(true)}
          className="h-full w-full object-cover opacity-55"
        />
      )}

      {/* Readability Contrast Scrim */}
      <div className="absolute inset-0 bg-gradient-to-b from-k360-obsidian/65 via-k360-obsidian/50 to-k360-obsidian" />

      {/* Signature -16deg CCC-17 Blue Prism Ray */}
      {showPrismRay && (
        <div
          className="absolute -top-36 left-1/2 h-[500px] w-[1320px] k360-prism-ray opacity-75 blur-[52px]"
          style={{
            transform: "translateX(-50%) rotate(-16deg)",
          }}
        />
      )}

      {/* Ambient Dark Blue Depth Anchor */}
      <div className="absolute -top-44 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-k360-navy/65 blur-[130px]" />

      {/* Pointer-Aware Luminous Optical Spotlight */}
      {!prefersReducedMotion && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: pointer.active ? 0.65 : 0.25,
            background: `radial-gradient(540px circle at ${pointer.x}% ${pointer.y}%, rgba(56, 182, 255, 0.16), transparent 64%)`,
          }}
        />
      )}

      {/* Tactile Micro-Grain Layer */}
      <div className="absolute inset-0 k360-grain opacity-[0.04] mix-blend-overlay" />

      {/* Bottom Seamless Obsidian Fade */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-k360-obsidian to-transparent" />
    </div>
  );
};
