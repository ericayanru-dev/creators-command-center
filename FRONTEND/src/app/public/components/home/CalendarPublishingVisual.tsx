
"use client";

import React, { useState } from "react";
import {
  Calendar,
  Clock,
  Check,
  AlertTriangle,
  RotateCcw,
} from "lucide-react";

import { PlatformIcon } from "@/components/shared/PlatformIcon";

interface TimezoneSample {
  id: string;
  label: string;
  localTime: string;
  utcIso: string;
  offset: string;
}

const TIMEZONE_SAMPLES: TimezoneSample[] = [
  {
    id: "ny",
    label: "America/New_York",
    localTime: "Thu · 09:00 AM EST",
    utcIso: "2026-11-26T14:00:00Z",
    offset: "UTC-5",
  },
  {
    id: "ldn",
    label: "Europe/London",
    localTime: "Thu · 02:00 PM GMT",
    utcIso: "2026-11-26T14:00:00Z",
    offset: "UTC+0",
  },
  {
    id: "lagos",
    label: "Africa/Lagos",
    localTime: "Thu · 03:00 PM WAT",
    utcIso: "2026-11-26T14:00:00Z",
    offset: "UTC+1",
  },
  {
    id: "tokyo",
    label: "Asia/Tokyo",
    localTime: "Thu · 11:00 PM JST",
    utcIso: "2026-11-26T14:00:00Z",
    offset: "UTC+9",
  },
];

export const CalendarPublishingVisual: React.FC = () => {
  const [tzIndex, setTzIndex] = useState(0);
  const [igRecovered, setIgRecovered] = useState(false);

  const activeTz = TIMEZONE_SAMPLES[tzIndex];

  return (
    <div
      aria-label="Interactive preview of Kreators360 timezone scheduling and selective retry ledger"
      className="overflow-hidden rounded-[18px] k360-card-dark k360-shadow-showcase text-white"
    >
      <div
        aria-hidden="true"
        className="h-px w-full k360-spectrum-line opacity-75"
      />

      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-k360-obsidian/90 px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-k360-navy text-k360-blue ring-1 ring-k360-blue/50">
            <Calendar className="h-4 w-4" />
          </span>

          <div className="min-w-0">
            <p className="font-mono text-[11px] text-k360-blue">
              Schedule &amp; Outcome Ledger
            </p>

            <p className="k360-display truncate text-[15px] font-semibold text-white">
              Regional timezone conversion &amp; selective retry
            </p>
          </div>
        </div>

        <span className="whitespace-nowrap font-mono text-[11px] text-k360-light-blue/70">
          Interactive demo
        </span>
      </div>

      <div className="space-y-5 p-6">
        {/* Interactive Regional Timezone Selector */}
        <div className="space-y-3 rounded-[12px] border border-white/[0.09] bg-k360-obsidian/85 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-white">
              <Clock className="h-3.5 w-3.5 text-k360-blue" />
              <span>
                Creator Local Schedule → Canonical UTC ISO
              </span>
            </span>

            <span className="font-mono text-[11px] tabular-nums text-k360-light-blue">
              {activeTz.offset}
            </span>
          </div>

          {/* Timezone Selector */}
          <div className="flex flex-wrap gap-1.5">
            {TIMEZONE_SAMPLES.map((tz, idx) => (
              <button
                key={tz.id}
                type="button"
                onClick={() => setTzIndex(idx)}
                aria-pressed={idx === tzIndex}
                className={`cursor-pointer whitespace-nowrap rounded-[6px] px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue ${
                  idx === tzIndex
                    ? "bg-k360-navy text-white ring-1 ring-k360-blue/70"
                    : "bg-white/[0.05] text-white/65 hover:bg-white/10 hover:text-white"
                }`}
              >
                {tz.label}
              </button>
            ))}
          </div>

          {/* Local Time and UTC Timestamp */}
          <div className="grid grid-cols-1 gap-2.5 pt-1 font-mono text-[12px] tabular-nums sm:grid-cols-2">
            <div className="rounded-[8px] border border-white/[0.08] bg-white/[0.025] px-3 py-2">
              <span className="block text-[10px] text-white/50">
                Local Wall Clock
              </span>

              <span className="font-medium text-white">
                {activeTz.localTime}
              </span>
            </div>

            <div className="rounded-[8px] border border-k360-blue/35 bg-k360-navy/60 px-3 py-2">
              <span className="block text-[10px] text-k360-light-blue">
                Stored UTC Timestamp
              </span>

              <span className="font-medium text-white">
                {activeTz.utcIso}
              </span>
            </div>
          </div>
        </div>

        {/* Independent Per-Platform Ledger */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-[12px]">
            <span className="font-semibold text-white/90">
              Per-Platform Execution Ledger
            </span>

            <span
              className={`font-medium ${
                igRecovered
                  ? "text-k360-green-light"
                  : "text-k360-warning-bg"
              }`}
            >
              {igRecovered
                ? "All Channels Published"
                : "Partial Success (2 / 3)"}
            </span>
          </div>

          <div className="space-y-2 text-[13px]">
            {/* YouTube */}
            <div className="flex items-center justify-between gap-3 rounded-[10px] border border-white/[0.08] bg-k360-obsidian/70 px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <PlatformIcon platform="youtube" size="sm" />
                <span className="font-medium text-white">
                  YouTube Channel
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12px] font-medium text-k360-green-light">
                <Check className="h-3.5 w-3.5" />
                Published (Attempt 1)
              </span>
            </div>

            {/* LinkedIn */}
            <div className="flex items-center justify-between gap-3 rounded-[10px] border border-white/[0.08] bg-k360-obsidian/70 px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <PlatformIcon platform="linkedin" size="sm" />
                <span className="font-medium text-white">
                  LinkedIn Profile
                </span>
              </div>

              <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12px] font-medium text-k360-green-light">
                <Check className="h-3.5 w-3.5" />
                Published (Attempt 1)
              </span>
            </div>

            {/* Instagram */}
            <div
              className={`flex flex-wrap items-center justify-between gap-2 rounded-[10px] border px-4 py-2.5 transition-colors ${
                igRecovered
                  ? "border-k360-green-light/40 bg-k360-green/20"
                  : "border-k360-red/50 bg-k360-red/18"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <PlatformIcon platform="instagram" size="sm" />
                <span className="font-medium text-white">
                  Instagram Account
                </span>
              </div>

              {igRecovered ? (
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[12px] font-medium text-k360-green-light">
                    <Check className="h-3.5 w-3.5" />
                    Recovered (Attempt 2)
                  </span>

                  <button
                    type="button"
                    onClick={() => setIgRecovered(false)}
                    className="cursor-pointer text-[11px] text-white/65 underline underline-offset-2 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue"
                  >
                    Reset
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1 whitespace-nowrap text-[12px] font-medium text-k360-red-light">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Failed channel
                  </span>

                  <button
                    type="button"
                    onClick={() => setIgRecovered(true)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] bg-k360-white px-2.5 py-1 text-[12px] font-semibold text-k360-navy transition-colors hover:bg-k360-light-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Retry Instagram only</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="text-[12px] text-white/50">
          Selective retry re-runs only failed channels so already-published
          networks are never duplicated.
        </p>
      </div>
    </div>
  );
};
