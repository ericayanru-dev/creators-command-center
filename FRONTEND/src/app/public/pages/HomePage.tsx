
"use client";

import React from "react";
import { Link, useNavigate } from "@/lib/navigation";
import {
  ArrowRight,
  Check,
  Layers,
  SlidersHorizontal,
  CalendarClock,
  ArrowUpRight,
} from "lucide-react";

import { PlatformIcon } from "@/components/shared/PlatformIcon";
import {
  SUPPORTED_PLATFORMS,
  PLATFORMS_CONFIG,
} from "@/lib/constants/platforms";
import { useAuth } from "@/hooks/useAuth";
import { PublicLayout } from "@/public/components/PublicLayout";

// Homepage supporting components.
// We will create/update these in the next stage.
import {
  Hero,
  LifecycleNarrativeStudio,
  DevelopmentNotice,
  PlanningChecklistVisual,
  PlatformAdaptationVisual,
  CalendarPublishingVisual,
  Reveal,
} from "@/public/components/home";

// Homepage content data.
// We will create/update this file in the next stage.
import {
  STACK_PILLARS,
  OPERATIONAL_CONTRASTS,
} from "@/public/data/homeData";

const PILLAR_ICONS: Record<string, React.ReactNode> = {
  layers: <Layers className="h-4 w-4 text-k360-blue" />,
  sliders: <SlidersHorizontal className="h-4 w-4 text-k360-blue" />,
  calendar: <CalendarClock className="h-4 w-4 text-k360-blue" />,
};

export function HomePage() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();

  return (
    <PublicLayout>
      {/* ================================================================
          SECTION 1: MODULAR LAYERED HERO
          ================================================================ */}
      <Hero />

      {/* ================================================================
          SECTION 2: VERIFIED FIVE-PLATFORM COVERAGE ECOSYSTEM
          ================================================================ */}
      <section className="w-full border-y border-white/[0.08] bg-k360-obsidian">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1">
              <p className="font-mono text-[11px] text-k360-blue">
                Approved Channel Rules
              </p>

              <p className="text-[14px] font-medium text-white/80">
                Built around five core social networks with verified format constraints
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 flex-1 lg:max-w-[740px]">
              {SUPPORTED_PLATFORMS.map((pid) => {
                const cfg = PLATFORMS_CONFIG[pid];

                return (
                  <div
                    key={pid}
                    className="rounded-[10px] border border-white/[0.08] bg-white/[0.025] px-3.5 py-2.5 flex items-center gap-2.5"
                  >
                    <PlatformIcon platform={pid} size="sm" />

                    <div className="min-w-0">
                      <span className="block text-[13px] font-semibold text-white truncate">
                        {cfg.name}
                      </span>

                      <span className="block font-mono text-[10px] text-k360-light-blue/70 tabular-nums">
                        {cfg.maxCaptionLength.toLocaleString()} ch
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: UNIFIED CREATOR OPERATIONS STACK
          ================================================================ */}
      <section className="relative bg-k360-obsidian py-24 sm:py-28">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="max-w-2xl space-y-4">
            <p className="font-mono text-[12px] text-k360-blue">
              Unified Creator Operations Stack
            </p>

            <h2 className="k360-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
              Three connected layers that replace scattered creator tools.
            </h2>

            <p className="text-[16px] leading-[1.65] text-white/70">
              Every module shares one canonical content model—so production checklists,
              platform adaptations, and timezone schedules stay continuously synchronized.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {STACK_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.num}
                delay={idx * 0.07}
                className={`${pillar.span} group relative overflow-hidden rounded-[18px] k360-card-dark-interactive p-7 sm:p-8 flex flex-col justify-between gap-6`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-k360-blue/45 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
                />

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[12px]">
                      <span className="flex h-8 w-8 items-center justify-center rounded-[7px] bg-k360-navy ring-1 ring-k360-blue/45">
                        {PILLAR_ICONS[pillar.iconKey]}
                      </span>

                      <span className="font-mono text-k360-light-blue/85">
                        {pillar.num} · {pillar.kicker}
                      </span>
                    </div>
                  </div>

                  <h3 className="k360-display text-[22px] sm:text-[24px] font-semibold leading-[1.22] tracking-[-0.02em] text-white">
                    {pillar.title}
                  </h3>

                  <p className="text-[15px] leading-[1.65] text-white/70 max-w-3xl">
                    {pillar.description}
                  </p>

                  <ul
                    className={`pt-2 ${
                      pillar.num === "03"
                        ? "grid grid-cols-1 md:grid-cols-3 gap-3"
                        : "space-y-2.5"
                    } text-[13px] text-white/85`}
                  >
                    {pillar.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2"
                      >
                        <Check className="h-4 w-4 text-k360-green-light shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.08]">
                  <a
                    href={pillar.href}
                    className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-k360-blue hover:text-k360-light-blue transition-colors"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: INTERACTIVE 10-STAGE LIFECYCLE STUDIO
          ================================================================ */}
      <section
        id="how-it-works"
        className="relative overflow-hidden border-t border-white/[0.08] bg-k360-obsidian py-24 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 k360-grid-dark opacity-45"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/3 h-[380px] w-[580px] rounded-full bg-k360-navy/60 blur-[130px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-10">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-4 max-w-2xl">
              <p className="font-mono text-[12px] text-k360-blue">
                The 10-Stage Content Lifecycle
              </p>

              <h2 className="k360-display text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                One continuous sequence from raw idea to verified ledger.
              </h2>

              <p className="text-[16px] leading-[1.6] text-white/70">
                Walk through every operational stage below—from capturing quick
                ideas and shooting checklists to validating channel rules,
                scheduling in local timezones, and tracking delivery outcomes.
              </p>
            </div>

            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-[8px] border border-k360-light-blue/20 bg-white/[0.04] px-4 py-2.5 text-[13px] font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              <span>Inspect full capability matrix</span>
              <ArrowRight className="h-3.5 w-3.5 text-k360-blue" />
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <LifecycleNarrativeStudio />
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: THREE INTERACTIVE CAPABILITY DEEP-DIVES
          ================================================================ */}
      <section
        id="capability-planning"
        className="border-t border-white/[0.08] bg-k360-obsidian py-24 sm:py-28"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-24">

          {/* DEEP-DIVE 1: PRODUCTION PLANNING */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[12px] text-k360-blue">
                01 · Production Planning &amp; Tasks
              </p>

              <h2 className="k360-display text-[clamp(1.85rem,3vw,2.55rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
                Keep ideas, call sheets, and operational tasks in lockstep.
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-white/70">
                Advance deliverables deliberately through Idea, Draft, Ready,
                Scheduled, and Published states. Attach shoot locations,
                equipment checklists, and priority tasks directly to the
                canonical record.
              </p>

              <ul className="space-y-3 pt-2 text-[14px] text-white/85">
                {[
                  "Canonical master record with format types, tags, and media status",
                  "Interactive shooting and gear checklists alongside manual call sheets",
                  "Operational tasks with Low, Medium, and High priority levels",
                  "Card grid, table catalog, Kanban board, and global Cmd+K search",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5"
                  >
                    <Check className="h-4 w-4 text-k360-green-light shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <PlanningChecklistVisual />
            </Reveal>
          </div>

          {/* DEEP-DIVE 2: MULTI-PLATFORM ADAPTATION */}
          <div
            id="capability-adaptation"
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-16 border-t border-white/[0.08]"
          >
            <Reveal
              delay={0.08}
              className="lg:col-span-7 order-2 lg:order-1"
            >
              <PlatformAdaptationVisual />
            </Reveal>

            <Reveal className="lg:col-span-5 order-1 lg:order-2 space-y-5">
              <p className="font-mono text-[12px] text-k360-blue">
                02 · Multi-Platform Adaptation
              </p>

              <h2 className="k360-display text-[clamp(1.85rem,3vw,2.55rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
                Shape channel-native versions for five core platforms.
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-white/70">
                Select any network in the studio to inspect how Kreators360
                validates caption budgets, title maximums, supported media
                MIME types, and aspect ratios before queuing.
              </p>

              <p className="text-[13px] leading-[1.6] text-white/55 pt-3 border-t border-white/[0.08]">
                Adaptation rules and feed approximation previews operate
                inside the workspace today; official third-party OAuth
                authorizations for live external posting remain under
                active development.
              </p>
            </Reveal>
          </div>

          {/* DEEP-DIVE 3: SCHEDULING AND RESILIENT DELIVERY */}
          <div
            id="capability-scheduling"
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-16 border-t border-white/[0.08]"
          >
            <Reveal className="lg:col-span-5 space-y-5">
              <p className="font-mono text-[12px] text-k360-blue">
                03 · Scheduling &amp; Resilient Delivery
              </p>

              <h2 className="k360-display text-[clamp(1.85rem,3vw,2.55rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
                Timezone-accurate calendars and isolated failure recovery.
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-[1.65] text-white/70">
                Schedule in your regional timezone with Daylight Saving
                accuracy normalized to UTC ISO timestamps. Each channel
                executes independently—try clicking Retry Instagram only
                in the interactive ledger.
              </p>

              <ul className="space-y-3 pt-2 text-[14px] text-white/85">
                {[
                  "Monthly editorial calendar with day-level schedule drawers",
                  "Pre-flight safeguards blocking drafts or past dates from queuing",
                  "Partial Success isolation with per-channel Selective Retry",
                  "Safe cancellation reverting unshipped schedules cleanly to Ready",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5"
                  >
                    <Check className="h-4 w-4 text-k360-green-light shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.08} className="lg:col-span-7">
              <CalendarPublishingVisual />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: OPERATIONAL COMPARISON MATRIX
          ================================================================ */}
      <section className="relative w-full bg-k360-azure text-k360-ink border-y border-k360-border py-24 sm:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 k360-grid-light opacity-50"
        />

        <div className="relative mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-12">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-[12px] font-medium text-k360-navy">
                Operational Architecture Comparison
              </p>

              <h2 className="k360-display text-[clamp(1.9rem,3.4vw,2.85rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-k360-ink">
                Built for creator operations, not merely scheduling posts.
              </h2>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-k360-navy hover:underline underline-offset-4 shrink-0"
            >
              <span>Read our engineering philosophy</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="overflow-hidden rounded-[16px] border border-k360-border bg-k360-white k360-shadow-card">

              {/* TABLE HEADER */}
              <div className="hidden md:grid md:grid-cols-12 border-b border-k360-border bg-k360-surface px-6 py-3.5 text-[12px] font-mono text-k360-muted">
                <span className="col-span-3">
                  Workflow Dimension
                </span>

                <span className="col-span-4">
                  Fragmented Tools
                </span>

                <span className="col-span-5 text-k360-navy font-semibold">
                  Kreators360 Canonical Model
                </span>
              </div>

              {/* TABLE BODY */}
              <div className="divide-y divide-k360-border">
                {OPERATIONAL_CONTRASTS.map((row) => (
                  <div
                    key={row.num}
                    className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 px-6 py-6 items-start"
                  >
                    <div className="md:col-span-3 flex items-baseline gap-2.5">
                      <span className="font-mono text-[12px] font-semibold text-k360-navy tabular-nums">
                        {row.num}
                      </span>

                      <span className="k360-display text-[16px] font-semibold text-k360-ink">
                        {row.area}
                      </span>
                    </div>

                    <div className="md:col-span-4 text-[14px] leading-[1.6] text-k360-slate">
                      <span className="md:hidden block font-mono text-[11px] text-k360-muted mb-1">
                        Fragmented Tools
                      </span>

                      {row.before}
                    </div>

                    <div className="md:col-span-5 text-[14px] leading-[1.6] text-k360-ink font-medium rounded-[10px] border border-k360-light-blue/70 bg-k360-azure/75 p-4 md:p-3.5">
                      <span className="md:hidden block font-mono text-[11px] text-k360-navy mb-1">
                        Kreators360 Model
                      </span>

                      {row.after}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: DEVELOPMENT NOTICE AND CLOSING CTA
          ================================================================ */}
      <section className="bg-k360-obsidian py-20 sm:py-24">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-10">

          {/* DEVELOPMENT NOTICE */}
          <Reveal>
            <DevelopmentNotice
              compact
              variant="dark"
              title="Active Development Status"
              description="Kreators360 is actively being built toward general release. Core content organization, production checklists, platform adaptations, editorial calendars, and local publishing recovery workflows are available to explore today while live third-party OAuth integrations and managed cloud persistence continue under development."
            />
          </Reveal>

          {/* CLOSING CTA */}
          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[20px] border border-k360-light-blue/18 bg-gradient-to-br from-k360-obsidian via-k360-navy to-k360-obsidian px-6 py-16 sm:px-14 sm:py-20 text-center text-white k360-shadow-showcase">

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[960px] k360-prism-ray opacity-70 blur-[48px]"
                style={{
                  transform: "translateX(-50%) rotate(-16deg)",
                }}
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 k360-grain opacity-[0.05] mix-blend-overlay"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-px k360-spectrum-line opacity-90"
              />

              <div className="relative z-10 mx-auto max-w-2xl space-y-6">
                <p className="font-mono text-[12px] text-k360-blue">
                  Start Organizing with Kreators360
                </p>

                <h2 className="k360-display text-[clamp(2rem,4vw,3.15rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-white">
                  Bring studio-grade structure to every release.
                </h2>

                <p className="text-[16px] leading-[1.6] text-white/75">
                  Create a free early-access workspace to organize your
                  content catalog, craft five-platform adaptations, and
                  map your upcoming schedule during active development.
                </p>

                <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        isAuthenticated ? "/dashboard" : "/signup"
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-[8px] bg-k360-white px-6 py-3 text-[14px] font-semibold text-k360-navy hover:bg-k360-light-blue transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue"
                  >
                    <span>
                      {isAuthenticated
                        ? "Open workspace"
                        : "Create free account"}
                    </span>

                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <Link
                    to="/features"
                    className="inline-flex items-center rounded-[8px] border border-k360-light-blue/30 bg-white/[0.05] px-5 py-3 text-[14px] font-medium text-white hover:bg-white/12 transition-colors whitespace-nowrap"
                  >
                    Explore all capabilities
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicLayout>
  );
};

export default HomePage;
