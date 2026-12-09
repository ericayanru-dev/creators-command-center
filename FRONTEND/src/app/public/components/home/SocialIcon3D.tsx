
"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { PlatformIcon } from "@/components/shared/PlatformIcon";
import type { FloatingSocialNode } from "./social-icons";

export interface SocialIcon3DProps {
  node: FloatingSocialNode;
}

const TILE_DIMENSIONS: Record<FloatingSocialNode["size"], string> = {
  sm: "h-12 w-12 rounded-[13px]",
  md: "h-14 w-14 rounded-[15px]",
  lg: "h-16 w-16 rounded-[18px]",
};

const ICON_SCALE: Record<FloatingSocialNode["size"], "md" | "lg" | "xl"> = {
  sm: "md",
  md: "lg",
  lg: "xl",
};

/**
 * Layered 3D-inspired obsidian/navy glass token for Kreators360's approved platforms.
 * Features specular CCC-17 Light Blue (#B0E9F4) top bevel, Middle Blue (#38B6FF) halo,
 * and extruded bottom edge depth. Static when prefers-reduced-motion is enabled.
 */
export const SocialIcon3D: React.FC<SocialIcon3DProps> = ({ node }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={false}
      animate={
        prefersReducedMotion
          ? { y: 0, rotate: node.rotateDeg }
          : {
              y: [-node.amplitude, node.amplitude, -node.amplitude],
              rotate: [
                node.rotateDeg - 1.5,
                node.rotateDeg + 1.5,
                node.rotateDeg - 1.5,
              ],
            }
      }
      transition={
        prefersReducedMotion
          ? undefined
          : {
              duration: node.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: node.delay,
            }
      }
      className={`pointer-events-none absolute ${node.positionClass} ${node.depthOpacity} flex items-center justify-center`}
      style={{ perspective: "900px" }}
    >
      {/* CCC-17 Blue Atmospheric Halo */}
      <div className="absolute inset-0 scale-125 rounded-full bg-k360-blue/20 blur-xl" />

      {/* Extruded 3D Glass Bevel Tile */}
      <div
        className={`relative flex items-center justify-center ${TILE_DIMENSIONS[node.size]} bg-gradient-to-br from-k360-navy/95 via-k360-obsidian/95 to-k360-ink/95 border border-k360-light-blue/25 shadow-[0_18px_38px_-10px_rgba(3,7,18,0.9),0_4px_0_0_rgba(3,5,94,0.9),inset_0_1px_0_0_rgba(176,233,244,0.38)] backdrop-blur-md`}
        style={{
          transform: "rotateX(10deg) rotateY(-8deg)",
        }}
      >
        <div className="pointer-events-none absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-k360-light-blue/70 to-transparent" />

        <PlatformIcon
          platform={node.id}
          size={ICON_SCALE[node.size]}
        />
      </div>
    </motion.div>
  );
};
