
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import {
  CheckSquare,
  Square,
  MapPin,
  FileText,
  ListChecks,
} from "lucide-react";

export const PlanningChecklistVisual: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  const [view, setView] = useState<"checklist" | "tasks">("checklist");

  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    outline: true,
    gear: true,
    exports: true,
    captions: false,
  });

  const checklistItems = [
    {
      id: "outline",
      label: "Finalize outline, script cues, and chapter timestamps",
    },
    {
      id: "gear",
      label: "Check key light diffusion, lav mic batteries, and SD cards",
    },
    {
      id: "exports",
      label: "Export 16:9 master video and 9:16 vertical cut",
    },
    {
      id: "captions",
      label: "Verify platform-specific captions and hashtags before scheduling",
    },
  ];

  const completedCount = checklistItems.filter(
    (item) => checkedIds[item.id]
  ).length;

  const progressPct = Math.round(
    (completedCount / checklistItems.length) * 100
  );

  const allComplete = completedCount === checklistItems.length;

  const toggleChecklist = (id: string) => {
    setCheckedIds((previous) => ({
      ...previous,
      [id]: !previous[id],
    }));
  };

  const tasks = [
    {
      title: "Color grade B-roll lighting comparison shots",
      priority: "High",
      priorityClass: "text-k360-red-light",
      state: "Open",
    },
    {
      title: "Prepare custom 16:9 YouTube thumbnail frame",
      priority: "Medium",
      priorityClass: "text-k360-warning-bg",
      state: "Open",
    },
    {
      title: "Attach finalized audio mix and caption draft",
      priority: "Low",
      priorityClass: "text-k360-green-light",
      state: "Completed",
    },
  ];

  return (
    <div
      aria-label="Interactive preview of Kreators360 content planning and production checklists"
      className="overflow-hidden rounded-[18px] k360-card-dark k360-shadow-showcase text-white"
    >
      <div
        aria-hidden="true"
        className="h-px w-full k360-spectrum-line opacity-75"
      />

      {/* Top Studio Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-k360-obsidian/90 px-6 py-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-k360-navy text-k360-blue ring-1 ring-k360-blue/45">
            <FileText className="h-4 w-4" />
          </span>

          <div className="min-w-0">
            <p className="font-mono text-[11px] text-k360-blue">
              Canonical Content Record
            </p>

            <p className="k360-display truncate text-[15px] font-semibold text-white">
              Studio Lighting Breakdown · Episode 04
            </p>
          </div>
        </div>

        {/* Interactive Mode Switcher */}
        <div className="inline-flex items-center rounded-[8px] border border-white/10 bg-white/[0.03] p-1">
          <button
            type="button"
            onClick={() => setView("checklist")}
            aria-pressed={view === "checklist"}
            className={`cursor-pointer whitespace-nowrap rounded-[6px] px-3 py-1 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue ${
              view === "checklist"
                ? "bg-k360-navy text-white ring-1 ring-k360-blue/60"
                : "text-white/60 hover:text-white"
            }`}
          >
            Call Sheet
          </button>

          <button
            type="button"
            onClick={() => setView("tasks")}
            aria-pressed={view === "tasks"}
            className={`cursor-pointer whitespace-nowrap rounded-[6px] px-3 py-1 text-[12px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-k360-blue ${
              view === "tasks"
                ? "bg-k360-navy text-white ring-1 ring-k360-blue/60"
                : "text-white/60 hover:text-white"
            }`}
          >
            Linked Tasks
          </button>
        </div>
      </div>

      <div className="space-y-5 p-6">
        {/* Call Sheet Metadata Strip */}
        <div className="grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-3">
          <div className="rounded-[10px] border border-white/[0.08] bg-k360-obsidian/70 px-3.5 py-2.5">
            <span className="block font-mono text-[10px] text-white/50">
              Format
            </span>
            <span className="font-semibold text-white">
              Long + Short Video
            </span>
          </div>

          <div className="rounded-[10px] border border-white/[0.08] bg-k360-obsidian/70 px-3.5 py-2.5">
            <span className="flex items-center gap-1 font-mono text-[10px] text-white/50">
              <MapPin className="h-3 w-3 text-k360-blue" />
              Shoot Location
            </span>
            <span className="font-semibold text-white">
              Main Studio Desk
            </span>
          </div>

          <div
            className={`rounded-[10px] border px-3.5 py-2.5 ${
              allComplete
                ? "border-k360-green-light/35 bg-k360-green/20"
                : "border-k360-blue/35 bg-k360-navy/55"
            }`}
          >
            <span className="block font-mono text-[10px] text-white/65">
              Lifecycle Stage
            </span>

            <span
              className={`font-semibold ${
                allComplete
                  ? "text-k360-green-light"
                  : "text-k360-light-blue"
              }`}
            >
              {allComplete ? "Ready for Queue" : "In Production"}
            </span>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === "checklist" ? (
            <motion.div
              key="checklist"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-[12px]">
                <span className="font-semibold text-white/90">
                  Interactive Shooting &amp; Gear Checklist
                </span>

                <span
                  className={`font-mono font-semibold tabular-nums ${
                    allComplete
                      ? "text-k360-green-light"
                      : "text-k360-blue"
                  }`}
                >
                  {completedCount} / {checklistItems.length} ({progressPct}%)
                </span>
              </div>

              {/* Progress Bar */}
              <div className="h-1.5 w-full overflow-hidden rounded-[2px] bg-white/10">
                <motion.div
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.3,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`h-full ${
                    allComplete
                      ? "bg-gradient-to-r from-k360-green to-k360-green-light"
                      : "bg-gradient-to-r from-k360-navy via-k360-blue to-k360-light-blue"
                  }`}
                />
              </div>

              {/* Interactive Checklist */}
              <ul className="divide-y divide-white/[0.07] rounded-[12px] border border-white/[0.08] bg-k360-obsidian/80 text-[13px]">
                {checklistItems.map((item) => {
                  const done = !!checkedIds[item.id];

                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleChecklist(item.id)}
                        aria-pressed={done}
                        className="flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-k360-blue"
                      >
                        {done ? (
                          <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-k360-green-light" />
                        ) : (
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-white/40" />
                        )}

                        <span
                          className={
                            done
                              ? "text-white/45 line-through"
                              : "font-medium text-white/90"
                          }
                        >
                          {item.label}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          ) : (
            <motion.div
              key="tasks"
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
              }
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
              className="space-y-3"
            >
              <div className="flex items-center justify-between text-[12px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-white/90">
                  <ListChecks className="h-3.5 w-3.5 text-k360-blue" />
                  <span>Operational Tasks Linked to Asset</span>
                </span>

                <span className="font-mono text-[11px] text-white/50">
                  Priority sorted
                </span>
              </div>

              <div className="divide-y divide-white/[0.07] rounded-[12px] border border-white/[0.08] bg-k360-obsidian/80 text-[13px]">
                {tasks.map((task) => (
                  <div
                    key={task.title}
                    className="flex items-center justify-between gap-4 px-4 py-3"
                  >
                    <span
                      className={
                        task.state === "Completed"
                          ? "text-white/45 line-through"
                          : "font-medium text-white/90"
                      }
                    >
                      {task.title}
                    </span>

                    <span
                      className={`shrink-0 whitespace-nowrap font-mono text-[11px] font-semibold ${task.priorityClass}`}
                    >
                      {task.priority} · {task.state}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-[12px] text-white/50">
          Interactive preview · Toggle checklist steps or switch tabs to see
          how planning data stays attached to the canonical item.
        </p>
      </div>
    </div>
  );
};
