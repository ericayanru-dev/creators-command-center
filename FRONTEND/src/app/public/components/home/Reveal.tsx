
"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

const STUDIO_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Scroll-triggered editorial reveal using compositor-only properties (opacity + transform).
 * Automatically renders immediately with zero displacement when prefers-reduced-motion is active.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className = "",
  delay = 0,
  y = 20,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: STUDIO_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export interface FloatingLayerProps {
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
  delay?: number;
}

/**
 * Subtle studio levitation for layered spatial cards in hero compositions.
 * Disabled automatically when prefers-reduced-motion is enabled.
 */
export const FloatingLayer: React.FC<FloatingLayerProps> = ({
  children,
  className = "",
  amplitude = 6,
  duration = 6.5,
  delay = 0,
}) => {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      animate={{ y: [-amplitude, amplitude, -amplitude] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
