
"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export const HeroContent: React.FC = () => {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-10 mx-auto max-w-[820px] text-center space-y-6"
    >
      <h1 className="k360-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-white">
        Everything behind great content{" "}
        <span className="k360-text-gradient">
          finally in one place
        </span>
        .
      </h1>

      <p className="mx-auto max-w-[650px] text-[17px] sm:text-[18px] leading-[1.6] text-white/80">
        Kreators <span className="k360-text-gradient">360</span>
      </p>

      <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
        <button
          type="button"
          onClick={() =>
            router.push(isAuthenticated ? "/dashboard" : "/signup")
          }
          className="inline-flex items-center gap-2 rounded-[8px] bg-k360-white px-6 py-3 text-[14px] font-semibold text-k360-navy hover:bg-k360-light-blue transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue"
        >
          <span>
            {isAuthenticated ? "Open workspace" : "Start free early access"}
          </span>
          <ArrowRight className="h-4 w-4" />
        </button>

        <a
          href="#how-it-works"
          className="inline-flex items-center gap-2 rounded-[8px] border border-white/15 bg-k360-obsidian/55 backdrop-blur-md px-5 py-3 text-[14px] font-medium text-white hover:bg-white/12 transition-colors whitespace-nowrap"
        >
          <span>Explore 10-stage workflow</span>
        </a>

        
      </div>
    </motion.div>
  );
};
