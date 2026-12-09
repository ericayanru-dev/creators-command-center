
"use client";

import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  Lightbulb,
  ClipboardList,
  FileText,
  FolderKanban,
  SlidersHorizontal,
  ShieldCheck,
  CalendarClock,
  Send,
  History,
  BarChart3,
  ArrowLeft,
  ArrowRight,
  Check,
} from "lucide-react";

export interface LifecycleStageItem {
  num: string;
  stage: string;
  phase: "01 · Foundation" | "02 · Adaptation" | "03 · Execution";
  summary: string;
  howItWorks: string;
  creatorRole: string;
  artifactTitle: string;
  artifactRows: {
    label: string;
    value: string;
    highlight?: boolean;
  }[];
  icon: React.ReactNode;
}

const LIFECYCLE_STAGES: LifecycleStageItem[] = [
  {
    num: "01",
    stage: "IDEA",
    phase: "01 · Foundation",
    summary: "Capture raw video concepts, working titles, and hooks immediately.",
    howItWorks:
      "Quick Idea capture stores rough thoughts in your catalog without forcing premature formatting or deadlines.",
    creatorRole:
      "You bring the concept; Kreators360 keeps it indexed so nothing gets buried in phone notes.",
    artifactTitle: "Quick Idea Capture",
    artifactRows: [
      {
        label: "Working Title",
        value: "Studio Lighting Breakdown · Ep. 04",
        highlight: true,
      },
      { label: "Lifecycle State", value: "IDEA (Unscheduled)" },
      { label: "Content Format", value: "Long Video + Vertical Short" },
    ],
    icon: <Lightbulb className="h-4 w-4" />,
  },
  {
    num: "02",
    stage: "PLAN",
    phase: "01 · Foundation",
    summary: "Structure shoot dates, call sheets, locations, and gear checklists.",
    howItWorks:
      "Manual production planning fields and linked priority tasks turn an abstract concept into an actionable shoot plan.",
    creatorRole:
      "Track equipment, talent cues, and pre-shoot tasks in one place rather than separate checklists.",
    artifactTitle: "Production Call Sheet",
    artifactRows: [
      {
        label: "Shoot Location",
        value: "Main Studio Desk · Softbox Rig",
        highlight: true,
      },
      { label: "Gear Checklist", value: "Key light, lav mic, dual SD cards" },
      { label: "Linked Tasks", value: "High / Medium / Low priority queue" },
    ],
    icon: <ClipboardList className="h-4 w-4" />,
  },
  {
    num: "03",
    stage: "CREATE",
    phase: "01 · Foundation",
    summary: "Draft one canonical master asset with core narrative copy and media.",
    howItWorks:
      "Maintain a single authoritative record for your title, description, tags, content format, and attached media metadata.",
    creatorRole:
      "Write and produce once around a single source of truth instead of duplicating drafts across tabs.",
    artifactTitle: "Canonical Master Asset",
    artifactRows: [
      {
        label: "Master Record",
        value: "Single authoritative brief & tags",
        highlight: true,
      },
      { label: "Attached Media", value: "16:9 Master + 9:16 Vertical Cut" },
      { label: "Lifecycle State", value: "DRAFT → READY transition ready" },
    ],
    icon: <FileText className="h-4 w-4" />,
  },
  {
    num: "04",
    stage: "ORGANIZE",
    phase: "01 · Foundation",
    summary: "Filter and search your entire pipeline by stage, format, or channel.",
    howItWorks:
      "Switch between card and table views, inspect Kanban pipeline stages, and jump across content, tasks, and platforms with global search.",
    creatorRole:
      "Keep active work separate from archived projects and always know what needs attention next.",
    artifactTitle: "Catalog & Pipeline Views",
    artifactRows: [
      {
        label: "Views Supported",
        value: "Card Grid · Table · Kanban Board",
        highlight: true,
      },
      { label: "Global Search", value: "Keyboard-first Cmd+K lookup" },
      { label: "Archive Hygiene", value: "Active vs Archived separation" },
    ],
    icon: <FolderKanban className="h-4 w-4" />,
  },
  {
    num: "05",
    stage: "ADAPT",
    phase: "02 · Adaptation",
    summary: "Create channel-specific versions tailored for each social network.",
    howItWorks:
      "Derive separate YouTube, Instagram, TikTok, LinkedIn, and Facebook versions linked directly to your master content item.",
    creatorRole:
      "Tailor hooks, SEO descriptions, and hashtags for each audience while preserving creative lineage.",
    artifactTitle: "Derivative Channel Versions",
    artifactRows: [
      {
        label: "YouTube Version",
        value: "SEO title + chapter description (5,000 max)",
        highlight: true,
      },
      { label: "TikTok & Instagram", value: "Vertical hook caption (2,200 max)" },
      { label: "LinkedIn & Facebook", value: "Commentary & community summary" },
    ],
    icon: <SlidersHorizontal className="h-4 w-4" />,
  },
  {
    num: "06",
    stage: "PREPARE",
    phase: "02 · Adaptation",
    summary: "Validate caption limits, media rules, and layout previews before release.",
    howItWorks:
      "Pre-flight checks verify required media types, character maximums, and feed approximation previews ahead of queuing.",
    creatorRole:
      "Catch length overflows or missing assets during preparation instead of encountering errors at publish time.",
    artifactTitle: "Pre-Flight Validation Gate",
    artifactRows: [
      {
        label: "Length Rules",
        value: "Verified against per-network limits",
        highlight: true,
      },
      { label: "Media Readiness", value: "Required MIME types & aspect ratios" },
      { label: "Preview Modal", value: "Feed approximation check complete" },
    ],
    icon: <ShieldCheck className="h-4 w-4" />,
  },
  {
    num: "07",
    stage: "SCHEDULE",
    phase: "03 · Execution",
    summary: "Plan explicit release times in your local timezone with UTC normalization.",
    howItWorks:
      "Set dates and times in your configured timezone with Daylight Saving accuracy, visible directly on the monthly editorial calendar.",
    creatorRole:
      "Reschedule or cancel pending slots prior to release with automatic status reversion back to Ready.",
    artifactTitle: "Timezone-Aware Calendar Slot",
    artifactRows: [
      {
        label: "Local Wall Clock",
        value: "Creator regional timezone (DST-aware)",
        highlight: true,
      },
      { label: "Canonical Storage", value: "Normalized UTC ISO timestamp" },
      { label: "Cancel Safeguard", value: "Reverts cleanly to READY state" },
    ],
    icon: <CalendarClock className="h-4 w-4" />,
  },
  {
    num: "08",
    stage: "PUBLISH",
    phase: "03 · Execution",
    summary: "Coordinate multi-platform releases with independent per-channel runs.",
    howItWorks:
      "Two-step review confirmation initiates independent per-platform execution so an issue on one channel does not halt others.",
    creatorRole:
      "Currently operates in a local workspace workflow while live third-party OAuth publishing pipelines are under active development.",
    artifactTitle: "Independent Channel Dispatch",
    artifactRows: [
      {
        label: "Review Confirmation",
        value: "Explicit two-step pre-publish gate",
        highlight: true,
      },
      { label: "Execution Model", value: "Isolated per-platform runs" },
      {
        label: "Integration Status",
        value: "Local workflow · Live OAuth in development",
      },
    ],
    icon: <Send className="h-4 w-4" />,
  },
  {
    num: "09",
    stage: "TRACK",
    phase: "03 · Execution",
    summary: "Inspect per-platform publishing history and selectively retry failures.",
    howItWorks:
      "An immutable attempt ledger records Published, Partial Success, or Failed states with targeted retry on failed destinations only.",
    creatorRole:
      "Review exact outcomes without risking duplicate uploads on networks that already succeeded.",
    artifactTitle: "Immutable Attempt Ledger",
    artifactRows: [
      {
        label: "Succeeded Channels",
        value: "Locked as Published (no duplicates)",
        highlight: true,
      },
      { label: "Failed Destination", value: "Isolated error + Selective Retry" },
      { label: "Audit Trail", value: "Per-attempt status and timestamp log" },
    ],
    icon: <History className="h-4 w-4" />,
  },
  {
    num: "10",
    stage: "ANALYZE",
    phase: "03 · Execution",
    summary: "Monitor pipeline velocity and normalized cross-channel summaries.",
    howItWorks:
      "Surface aggregated workspace activity, publication milestones, and basic performance overview structures in one view.",
    creatorRole:
      "Live third-party platform analytics ingestion is planned alongside official OAuth channel connections.",
    artifactTitle: "Pipeline & Activity Overview",
    artifactRows: [
      {
        label: "Pipeline Breakdown",
        value: "Draft · Ready · Scheduled · Published",
        highlight: true,
      },
      { label: "Notifications", value: "Completion, failure, and milestone alerts" },
      { label: "External Sync", value: "Planned alongside live OAuth APIs" },
    ],
    icon: <BarChart3 className="h-4 w-4" />,
  },
];

/**
 * Interactive 10-Stage Editorial Narrative Studio.
 *
 * CCC-17 Official Primary Blue:
 * #03055E / #38B6FF / #B0E9F4
 *
 * Green System:
 * #52CBB8
 */
export const LifecycleNarrativeStudio: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const current = LIFECYCLE_STAGES[activeIndex];
  const progressWidth = `${((activeIndex + 1) / LIFECYCLE_STAGES.length) * 100}%`;

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev === 0 ? LIFECYCLE_STAGES.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % LIFECYCLE_STAGES.length);
  };

  return (
    <div className="space-y-6">
      {/* Connected 10-Stage Interactive Rail */}
      <div className="space-y-3.5">
        {/* Progress Track */}
        <div className="relative h-[3px] w-full overflow-hidden rounded-[2px] bg-white/[0.08]">
          <motion.div
            animate={{ width: progressWidth }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-gradient-to-r from-k360-navy via-k360-blue to-k360-light-blue"
          />
        </div>

        {/* Stage Navigation */}
        <div
          role="tablist"
          aria-label="Ten stages of the Kreators360 content lifecycle"
          className="grid grid-cols-2 gap-2 sm:grid-cols-5 lg:grid-cols-10"
        >
          {LIFECYCLE_STAGES.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const isPassed = idx < activeIndex;

            return (
              <button
                key={item.num}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`lifecycle-panel-${item.num}`}
                id={`lifecycle-tab-${item.num}`}
                onClick={() => setActiveIndex(idx)}
                className={`group relative cursor-pointer rounded-[10px] border px-3 py-3 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue ${
                  isSelected
                    ? "border-k360-blue bg-k360-navy text-white shadow-[0_8px_24px_-8px_rgba(56,182,255,0.45)]"
                    : isPassed
                      ? "border-k360-light-blue/20 bg-white/[0.045] text-white/90 hover:border-k360-blue/50"
                      : "border-white/[0.08] bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white"
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected
                        ? "text-k360-light-blue"
                        : isPassed
                          ? "text-k360-blue"
                          : "text-white/40"
                    }`}
                  >
                    {item.num}
                  </span>

                  {isPassed && (
                    <Check className="h-3 w-3 text-k360-green-light" />
                  )}
                </div>

                <span className="mt-2 block text-[11px] font-semibold tracking-[0.03em]">
                  {item.stage}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Stage Panel */}
      <div
        id={`lifecycle-panel-${current.num}`}
        role="tabpanel"
        aria-labelledby={`lifecycle-tab-${current.num}`}
        className="relative overflow-hidden rounded-[18px] k360-card-dark"
      >
        <div
          aria-hidden="true"
          className="h-px w-full k360-spectrum-line opacity-75"
        />

        <div className="p-6 sm:p-8 lg:p-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.num}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }
              }
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
            >
              {/* Left Narrative Column */}
              <div className="space-y-5 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3 text-[13px]">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[7px] bg-k360-navy text-k360-blue ring-1 ring-k360-blue/50">
                    {current.icon}
                  </span>

                  <span className="font-mono tabular-nums text-k360-blue">
                    Stage {current.num} / 10
                  </span>

                  <span aria-hidden="true" className="text-white/25">
                    ·
                  </span>

                  <span className="text-k360-light-blue/80">
                    {current.phase}
                  </span>
                </div>

                <h3 className="k360-display text-[clamp(1.45rem,2.4vw,2rem)] font-semibold leading-[1.2] tracking-[-0.025em] text-white">
                  {current.summary}
                </h3>

                <p className="text-[15px] leading-[1.65] text-white/75 sm:text-[16px]">
                  {current.howItWorks}
                </p>

                <p className="border-t border-white/[0.08] pt-4 text-[14px] leading-[1.6] text-white/85">
                  {current.creatorRole}
                </p>

                {/* Navigation Controls */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] border border-white/14 bg-white/[0.04] px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Previous</span>
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[7px] bg-k360-white px-4 py-2 text-[13px] font-semibold text-k360-navy transition-colors hover:bg-k360-light-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue"
                  >
                    <span>Next stage</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Right Contextual Stage Artifact */}
              <div className="lg:col-span-5">
                <div className="space-y-4 rounded-[14px] border border-k360-light-blue/14 bg-k360-obsidian p-5 sm:p-6">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <span className="text-[13px] font-semibold text-white">
                      {current.artifactTitle}
                    </span>

                    <span className="font-mono text-[11px] text-k360-blue">
                      {current.stage}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {current.artifactRows.map((row) => (
                      <div
                        key={row.label}
                        className={`rounded-[9px] border px-4 py-3 ${
                          row.highlight
                            ? "border-k360-blue/40 bg-k360-navy/55"
                            : "border-white/[0.08] bg-white/[0.025]"
                        }`}
                      >
                        <span className="block font-mono text-[11px] text-white/50">
                          {row.label}
                        </span>

                        <span className="mt-0.5 block text-[13px] font-medium text-white">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export const ProductPreviewFrame = LifecycleNarrativeStudio;
