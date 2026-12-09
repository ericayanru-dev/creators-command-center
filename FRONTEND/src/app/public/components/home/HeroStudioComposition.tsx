
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  Check,
  Clock,
  RotateCcw,
  AlertTriangle,
  SlidersHorizontal,
  Layers,
} from "lucide-react";

import { PlatformIcon } from "@/components/shared/PlatformIcon";
import { PLATFORMS_CONFIG } from "@/lib/constants/platforms";

type LifecycleState =
  | "IDEA"
  | "DRAFT"
  | "READY"
  | "SCHEDULED"
  | "PUBLISHED";

interface StageSpec {
  id: LifecycleState;
  label: string;
  fileName: string;
  progress: number;
  summary: string;
  specLines: {
    key: string;
    value: string;
    tone?: "blue" | "light" | "green" | "warning";
  }[];
  channelsReady: number;
  scheduleDisplay: string;
  utcDisplay: string;
}

const LIFECYCLE_SPECS: StageSpec[] = [
  {
    id: "IDEA",
    label: "Idea",
    fileName: "01-idea.record",
    progress: 20,
    summary:
      "Capture raw video concepts, hooks, and content format without forcing deadlines.",
    specLines: [
      {
        key: "masterAsset",
        value: '"Studio Lighting Breakdown · Ep. 04"',
        tone: "light",
      },
      { key: "lifecycleState", value: "IDEA", tone: "blue" },
      {
        key: "contentFormat",
        value: '["Long Video", "Vertical Cut"]',
      },
      {
        key: "callSheet",
        value: "pending (unscheduled)",
        tone: "warning",
      },
      {
        key: "platformRules",
        value: "0 / 5 adaptations derived",
      },
    ],
    channelsReady: 0,
    scheduleDisplay: "Not queued yet",
    utcDisplay: "—",
  },
  {
    id: "DRAFT",
    label: "Draft",
    fileName: "02-draft.record",
    progress: 45,
    summary:
      "Attach manual call sheet locations, gear checklists, and linked priority tasks.",
    specLines: [
      {
        key: "masterAsset",
        value: '"Studio Lighting Breakdown · Ep. 04"',
        tone: "light",
      },
      { key: "lifecycleState", value: "DRAFT", tone: "blue" },
      {
        key: "shootLocation",
        value: '"Main Studio Desk · Softbox Rig"',
      },
      {
        key: "gearChecklist",
        value: "3 / 4 items verified",
        tone: "green",
      },
      {
        key: "linkedTasks",
        value: "High: Color grade · Med: Thumbnail",
      },
    ],
    channelsReady: 2,
    scheduleDisplay: "Pre-production active",
    utcDisplay: "—",
  },
  {
    id: "READY",
    label: "Ready",
    fileName: "03-ready.record",
    progress: 75,
    summary:
      "All five platform adaptations validated against character limits and aspect ratios.",
    specLines: [
      {
        key: "masterAsset",
        value: '"Studio Lighting Breakdown · Ep. 04"',
        tone: "light",
      },
      { key: "lifecycleState", value: "READY", tone: "green" },
      {
        key: "adaptations",
        value: "YouTube · TikTok · IG · LinkedIn · FB",
        tone: "blue",
      },
      {
        key: "captionValidation",
        value: "5 / 5 within platform limits",
        tone: "green",
      },
      {
        key: "mediaReadiness",
        value: "16:9 Master + 9:16 Cut attached",
        tone: "green",
      },
    ],
    channelsReady: 5,
    scheduleDisplay: "Eligible for calendar",
    utcDisplay: "Ready for UTC lock",
  },
  {
    id: "SCHEDULED",
    label: "Scheduled",
    fileName: "04-schedule.record",
    progress: 90,
    summary:
      "Queued in creator local wall clock and normalized to UTC ISO with DST awareness.",
    specLines: [
      {
        key: "masterAsset",
        value: '"Studio Lighting Breakdown · Ep. 04"',
        tone: "light",
      },
      { key: "lifecycleState", value: "SCHEDULED", tone: "blue" },
      {
        key: "creatorTimezone",
        value: '"America/New_York" (DST-aware)',
      },
      {
        key: "localWallClock",
        value: '"Thu · 09:00 AM EST"',
        tone: "light",
      },
      {
        key: "canonicalUtcIso",
        value: '"2026-11-26T14:00:00Z"',
        tone: "green",
      },
    ],
    channelsReady: 5,
    scheduleDisplay: "09:00 AM EST",
    utcDisplay: "14:00:00Z UTC",
  },
  {
    id: "PUBLISHED",
    label: "Published",
    fileName: "05-ledger.record",
    progress: 100,
    summary:
      "Independent per-channel delivery recorded in the immutable publishing ledger.",
    specLines: [
      {
        key: "masterAsset",
        value: '"Studio Lighting Breakdown · Ep. 04"',
        tone: "light",
      },
      { key: "lifecycleState", value: "PUBLISHED", tone: "green" },
      {
        key: "dispatchModel",
        value: "independent_per_channel",
        tone: "blue",
      },
      {
        key: "succeeded",
        value: '["YouTube", "LinkedIn", "TikTok"]',
        tone: "green",
      },
      {
        key: "selectiveRetry",
        value: "Enabled for isolated failures only",
        tone: "warning",
      },
    ],
    channelsReady: 5,
    scheduleDisplay: "Ledger finalized",
    utcDisplay: "2026-11-26T14:00Z",
  },
];

const PREVIEW_PLATFORMS = [
  "youtube",
  "tiktok",
  "instagram",
  "linkedin",
  "facebook",
] as const;

/**
 * Prisma-inspired wide split interactive Studio Showcase for the Homepage Hero.
 * Left pane: structured operational spec driven by live lifecycle tabs.
 * Right pane: workspace output (platform budgets, timezone normalization, selective retry).
 * Styled with CCC-17 UI Design System v2.4 tokens.
 */
export const HeroStudioComposition: React.FC = () => {
  const [activeState, setActiveState] =
    useState<LifecycleState>("READY");

  const [retriedIg, setRetriedIg] = useState(false);

  const prefersReducedMotion = useReducedMotion();

  const current =
    LIFECYCLE_SPECS.find((stage) => stage.id === activeState) ??
    LIFECYCLE_SPECS[2];

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: prefersReducedMotion ? 0 : 0.65,
        ease: [0.16, 1, 0.3, 1],
      }}
      aria-label="Interactive preview of Kreators360 canonical workflow specification and live workspace output"
      className="relative mx-auto w-full max-w-[1120px] text-left"
    >
      {/* Subtle Blue Prism Glow Behind Showcase Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -top-8 bottom-6 rounded-[28px] bg-gradient-to-r from-k360-navy/55 via-k360-blue/20 to-k360-light-blue/15 blur-3xl opacity-85"
      />

      <div className="relative rounded-[18px] k360-card-dark k360-shadow-showcase overflow-hidden">
        {/* Specular Top Spectrum Edge */}
        <div
          aria-hidden="true"
          className="h-px w-full k360-spectrum-line opacity-90"
        />

        {/* Top Console Bar with Lifecycle Stage Switcher */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/[0.08] bg-k360-obsidian/90 px-5 py-3.5">
          <div className="flex items-center gap-3 min-w-0">
            <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-white">
              <Layers className="h-4 w-4 text-k360-blue shrink-0" />
              <span className="truncate">
                Canonical Operations Engine
              </span>
            </span>

            <span
              aria-hidden="true"
              className="hidden sm:inline text-white/25"
            >
              /
            </span>

            <span className="hidden sm:inline font-mono text-[12px] text-k360-light-blue/75 tabular-nums">
              {current.fileName}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Select content lifecycle state"
            className="inline-flex items-center gap-1 rounded-[9px] border border-white/10 bg-white/[0.03] p-1 overflow-x-auto"
          >
            {LIFECYCLE_SPECS.map((stage) => {
              const isSelected = stage.id === activeState;

              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveState(stage.id)}
                  className={`relative rounded-[6px] px-3 py-1.5 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue ${
                    isSelected
                      ? "text-white"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={
                        prefersReducedMotion
                          ? undefined
                          : "prisma-hero-tab"
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.2,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="absolute inset-0 rounded-[6px] bg-k360-navy ring-1 ring-k360-blue/65"
                    />
                  )}

                  <span className="relative z-10">
                    {stage.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Dual-Pane Architecture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.08]">
          {/* Left Pane: Canonical Workflow Contract */}
          <div className="lg:col-span-6 p-6 sm:p-7 bg-k360-obsidian/65 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-mono text-k360-blue">
                  Canonical Record Definition
                </span>

                <span className="font-mono text-white/50 tabular-nums">
                  {current.progress}% lifecycle
                </span>
              </div>

              {/* Structured Record Lines */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: 6 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : { opacity: 0, y: -6 }
                  }
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.18,
                  }}
                  className="rounded-[12px] border border-white/[0.08] bg-k360-obsidian p-4 sm:p-5 font-mono text-[12px] sm:text-[13px] leading-[1.8] space-y-1.5 overflow-x-auto"
                >
                  <div className="text-white/45">
                    <span className="text-k360-blue">record</span>{" "}
                    <span className="text-white font-medium">
                      CreatorRelease
                    </span>{" "}
                    {"{"}
                  </div>

                  {current.specLines.map((line, index) => (
                    <div
                      key={line.key}
                      className="flex items-baseline gap-3 pl-3"
                    >
                      <span className="text-white/25 select-none w-4 text-right tabular-nums text-[11px]">
                        {index + 1}
                      </span>

                      <span className="text-k360-light-blue/80 shrink-0">
                        {line.key}:
                      </span>

                      <span
                        className={
                          line.tone === "green"
                            ? "text-k360-green-light font-medium"
                            : line.tone === "blue"
                              ? "text-k360-blue font-medium"
                              : line.tone === "warning"
                                ? "text-k360-warning-bg"
                                : "text-white/90"
                        }
                      >
                        {line.value}
                      </span>
                    </div>
                  ))}

                  <div className="text-white/45">{"}"}</div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="space-y-3">
              <div className="h-1 w-full overflow-hidden rounded-[2px] bg-white/10">
                <motion.div
                  animate={{ width: `${current.progress}%` }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.35,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`h-full ${
                    current.id === "PUBLISHED"
                      ? "bg-gradient-to-r from-k360-green to-k360-green-light"
                      : "bg-gradient-to-r from-k360-navy via-k360-blue to-k360-light-blue"
                  }`}
                />
              </div>

              <p className="text-[13px] leading-[1.6] text-white/70">
                {current.summary}
              </p>
            </div>
          </div>

          {/* Right Pane: Workspace Output */}
          <div className="lg:col-span-6 p-6 sm:p-7 bg-k360-ink/40 space-y-5">
            {/* Derived Platform Rules */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[12px]">
                <span className="inline-flex items-center gap-1.5 font-medium text-white">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-k360-blue" />
                  <span>Derived Channel Adaptations</span>
                </span>

                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    current.channelsReady === 5
                      ? "text-k360-green-light"
                      : "text-k360-light-blue/75"
                  }`}
                >
                  {current.channelsReady} / 5 validated
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {PREVIEW_PLATFORMS.map((platform, index) => {
                  const cfg = PLATFORMS_CONFIG[platform];
                  const ready = index < current.channelsReady;

                  return (
                    <div
                      key={platform}
                      className={`flex items-center justify-between gap-2 rounded-[8px] border px-3 py-2 text-[12px] transition-colors ${
                        ready
                          ? "border-k360-blue/25 bg-k360-navy/35"
                          : "border-white/[0.07] bg-white/[0.02]"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <PlatformIcon
                          platform={platform}
                          size="sm"
                        />

                        <span className="font-medium text-white truncate">
                          {cfg.name}
                        </span>
                      </div>

                      <span className="font-mono text-[11px] text-k360-light-blue/75 tabular-nums whitespace-nowrap">
                        {cfg.maxCaptionLength.toLocaleString()} ch
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Timezone Conversion and Delivery Ledger */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Timezone Lock */}
              <div className="rounded-[10px] border border-white/[0.09] bg-k360-obsidian/80 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-white/60">
                  <span className="inline-flex items-center gap-1.5 text-k360-blue font-medium">
                    <Clock className="h-3 w-3" />
                    <span>Timezone Lock</span>
                  </span>

                  <span className="font-mono">DST-aware</span>
                </div>

                <div className="font-mono text-[13px] font-semibold text-white tabular-nums">
                  {current.scheduleDisplay}
                </div>

                <div className="font-mono text-[11px] text-k360-light-blue/80 tabular-nums">
                  UTC: {current.utcDisplay}
                </div>
              </div>

              {/* Delivery Ledger */}
              <div className="rounded-[10px] border border-white/[0.09] bg-k360-obsidian/80 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-white/90">
                    Delivery Ledger
                  </span>

                  <span
                    className={`font-medium ${
                      retriedIg
                        ? "text-k360-green-light"
                        : "text-k360-warning-bg"
                    }`}
                  >
                    {retriedIg ? "Recovered" : "Partial isolation"}
                  </span>
                </div>

                {retriedIg ? (
                  <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px]">
                    <span className="inline-flex items-center gap-1 text-k360-green-light font-medium">
                      <Check className="h-3 w-3" />
                      Instagram synced
                    </span>

                    <button
                      type="button"
                      onClick={() => setRetriedIg(false)}
                      className="text-white/55 hover:text-white underline underline-offset-2 cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2 pt-0.5 text-[11px]">
                    <span className="inline-flex items-center gap-1 text-k360-red-light">
                      <AlertTriangle className="h-3 w-3" />
                      IG failed
                    </span>

                    <button
                      type="button"
                      onClick={() => setRetriedIg(true)}
                      className="inline-flex items-center gap-1 rounded-[5px] bg-k360-blue px-2 py-0.5 text-[11px] font-semibold text-k360-ink hover:bg-k360-light-blue transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-2.5 w-2.5" />
                      <span>Retry IG</span>
                    </button>
                  </div>
                )}

                <p className="text-[11px] text-white/55">
                  Succeeded channels stay untouched
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
