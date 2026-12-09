
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Check, SlidersHorizontal } from "lucide-react";

import { PlatformIcon } from "@/components/shared/PlatformIcon";
import {
  PLATFORMS_CONFIG,
  SUPPORTED_PLATFORMS,
} from "@/lib/constants/platforms";

type SupportedPlatform = (typeof SUPPORTED_PLATFORMS)[number];

interface PlatformSample {
  headline: string;
  draftCopy: string;
  aspectLabel: string;
  frameClass: string;
}

const PLATFORM_SAMPLES: Record<SupportedPlatform, PlatformSample> = {
  youtube: {
    headline: "How We Light a Single-Desk Creator Studio (Full Breakdown)",
    draftCopy:
      "Chapter markers, softbox placement distances, key-to-fill ratios, and lens settings from our latest studio shoot — adapted for YouTube search and chapter discovery.",
    aspectLabel: "16:9 Landscape · 9:16 Shorts",
    frameClass: "aspect-video w-full max-w-[204px]",
  },

  tiktok: {
    headline: "Vertical Hook Cut · 3-Point Desk Lighting in 45 Seconds",
    draftCopy:
      "One softbox, one practical rim lamp, zero flat shadows. Swipe through the exact key light angle we used for Episode 04. #CreatorStudio #LightingSetup",
    aspectLabel: "9:16 Vertical Video",
    frameClass: "aspect-[9/16] w-[92px]",
  },

  instagram: {
    headline: "Carousel & Reel Companion · Studio Lighting Diagram",
    draftCopy:
      "Save this lighting map before your next shoot day. Swipe for overhead positioning, color temperature contrast, and bounce placement.",
    aspectLabel: "9:16 Reel · 4:5 Feed",
    frameClass: "aspect-[4/5] w-[120px]",
  },

  linkedin: {
    headline: "Consistent production systems beat expensive studio gear",
    draftCopy:
      "Most creators lose hours re-rigging lights every week. Documenting one repeatable call sheet and desk layout cuts setup time before a camera ever turns on.",
    aspectLabel: "16:9 Video · 1:1 Image · Text",
    frameClass: "aspect-[16/10] w-full max-w-[196px]",
  },

  facebook: {
    headline: "Behind the Scenes: Episode 04 Desk Lighting Walkthrough",
    draftCopy:
      "Full breakdown of our studio lighting rig, gear checklist, and warm-vs-cool contrast setup for independent video production.",
    aspectLabel: "16:9 · 1:1 · 9:16 Video/Image",
    frameClass: "aspect-[16/10] w-full max-w-[196px]",
  },
};

export const PlatformAdaptationVisual: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const [selectedPlatform, setSelectedPlatform] =
    useState<SupportedPlatform>("youtube");

  const config = PLATFORMS_CONFIG[selectedPlatform];
  const sample = PLATFORM_SAMPLES[selectedPlatform];

  const usedChars = sample.draftCopy.length;

  const charPct = Math.min(
    100,
    Math.max(
      4,
      Math.round((usedChars / config.maxCaptionLength) * 100)
    )
  );

  return (
    <div
      aria-label="Interactive preview of Kreators360 multi-platform content adaptation"
      className="overflow-hidden rounded-[18px] k360-card-dark k360-shadow-showcase text-white"
    >
      <div
        aria-hidden="true"
        className="h-px w-full k360-spectrum-line opacity-75"
      />

      {/* Header */}
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-k360-obsidian/90 px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-k360-navy text-k360-blue ring-1 ring-k360-blue/45">
            <SlidersHorizontal className="h-4 w-4" />
          </span>

          <div className="min-w-0">
            <p className="font-mono text-[11px] text-k360-blue">
              Channel Adaptation Studio
            </p>

            <p className="k360-display truncate text-[15px] font-semibold text-white">
              One master brief → five native channel versions
            </p>
          </div>
        </div>
      </div>

      {/* Platform Selector Rail */}
      <div
        role="tablist"
        aria-label="Select social platform rules preview"
        className="flex items-center gap-1.5 overflow-x-auto border-b border-white/[0.08] bg-k360-obsidian/55 px-5 py-3"
      >
        {SUPPORTED_PLATFORMS.map((platform) => {
          const item = PLATFORMS_CONFIG[platform];
          const active = platform === selectedPlatform;

          return (
            <button
              key={platform}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedPlatform(platform)}
              className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[7px] px-3 py-1.5 text-[12px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue ${
                active
                  ? "bg-k360-navy text-white ring-1 ring-k360-blue/65"
                  : "bg-white/[0.04] text-white/65 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              <PlatformIcon platform={platform} size="sm" />
              <span>{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Morphing Preview Body */}
      <div className="space-y-5 p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedPlatform}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: -8 }
            }
            transition={{
              duration: prefersReducedMotion ? 0 : 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12"
          >
            {/* Aspect-Ratio Visual Frame */}
            <div className="relative flex min-h-[190px] flex-col items-center justify-center overflow-hidden rounded-[12px] border border-white/[0.09] bg-k360-obsidian p-5 sm:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-k360-navy/70 via-transparent to-k360-blue/20"
              />

              <div
                className={`relative z-10 ${sample.frameClass} flex flex-col items-center justify-center rounded-[8px] border border-k360-blue/55 bg-gradient-to-br from-k360-navy via-k360-navy/75 to-k360-ink p-2.5 text-center shadow-lg`}
              >
                <PlatformIcon
                  platform={selectedPlatform}
                  size="md"
                  showBackground
                />

                <span className="mt-2 font-mono text-[10px] font-medium text-k360-light-blue">
                  {config.mediaAspectRatios[0]}
                </span>
              </div>

              <span className="relative z-10 mt-3 font-mono text-[11px] text-white/70">
                {sample.aspectLabel}
              </span>
            </div>

            {/* Tailored Copy & Rule Validation */}
            <div className="space-y-4 sm:col-span-7">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="font-mono text-k360-blue">
                    {config.name} Derivative Draft
                  </span>

                  <span className="inline-flex items-center gap-1 font-medium text-k360-green-light">
                    <Check className="h-3.5 w-3.5" />
                    Rules validated
                  </span>
                </div>

                <p className="text-[15px] font-semibold leading-[1.35] text-white">
                  {sample.headline}
                </p>

                <p className="text-[13px] leading-[1.6] text-white/70">
                  {sample.draftCopy}
                </p>
              </div>

              {/* Character Budget Meter */}
              <div className="space-y-2 rounded-[10px] border border-white/[0.08] bg-k360-obsidian/80 p-3.5">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium text-white/90">
                    Caption Budget
                  </span>

                  <span className="font-mono tabular-nums text-k360-light-blue">
                    {usedChars} / {config.maxCaptionLength.toLocaleString()} chars
                  </span>
                </div>

                <div className="h-1.5 w-full overflow-hidden rounded-[2px] bg-white/10">
                  <div
                    style={{ width: `${charPct}%` }}
                    className="h-full bg-gradient-to-r from-k360-navy via-k360-blue to-k360-light-blue"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] text-white/55">
                  <span className="capitalize">
                    Media: {config.supportedMediaTypes.join(" · ")}
                  </span>

                  {config.maxTitleLength && (
                    <span className="font-mono tabular-nums">
                      Title max {config.maxTitleLength}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="text-[12px] text-white/50">
          Domain constraints sourced directly from Kreators360 platform
          rules. Live third-party OAuth delivery is under active development.
        </p>
      </div>
    </div>
  );
};