
export interface StackPillar {
  num: string;
  kicker: string;
  title: string;
  description: string;
  highlights: string[];
  href: string;
  cta: string;
  iconKey: "layers" | "sliders" | "calendar";
  span: string;
}

export interface OperationalContrast {
  num: string;
  area: string;
  before: string;
  after: string;
}

export const STACK_PILLARS: StackPillar[] = [
  {
    num: "01",
    kicker: "Content Catalog & Production",
    title: "Canonical assets, call sheets, and linked priority tasks",
    description:
      "Start every deliverable as one authoritative master record. Attach shoot locations, equipment checklists, and Low, Medium, or High priority tasks so pre-production never fractures across separate apps.",
    highlights: [
      "Enforced Idea → Draft → Ready → Scheduled → Published lifecycle",
      "Card grid, table catalog, Kanban pipeline, and Cmd+K global search",
    ],
    href: "#capability-planning",
    cta: "Inspect planning workspace",
    iconKey: "layers",
    span: "lg:col-span-7",
  },
  {
    num: "02",
    kicker: "Adaptation Engine",
    title: "Five-platform derivative versions",
    description:
      "Shape channel-native titles, captions, hashtags, and media specs from one master asset while verifying character budgets and aspect ratios ahead of queuing.",
    highlights: [
      "Domain-verified limits for YouTube, TikTok, Instagram, Facebook & LinkedIn",
      "Built-in feed approximation preview modal before release",
    ],
    href: "#capability-adaptation",
    cta: "Inspect adaptation studio",
    iconKey: "sliders",
    span: "lg:col-span-5",
  },
  {
    num: "03",
    kicker: "Timezone Scheduling & Resilient Ledger",
    title:
      "DST-accurate regional scheduling with isolated per-channel Selective Retry",
    description:
      "Schedule Ready items in your configured regional timezone, normalized cleanly to UTC ISO timestamps. When multi-network execution runs, each channel operates independently in an immutable ledger—so an isolated failure can be retried alone without duplicating published channels.",
    highlights: [
      "Monthly editorial calendar with day-level schedule drawers and safe cancellation back to Ready",
      "Pre-flight validation safeguards blocking drafts, missing media, or past timestamps",
      "Explicit Published, Partial Success, and Failed attempt history with targeted Selective Retry",
    ],
    href: "#capability-scheduling",
    cta: "Inspect calendar & ledger",
    iconKey: "calendar",
    span: "lg:col-span-12",
  },
];

export const OPERATIONAL_CONTRASTS: OperationalContrast[] = [
  {
    num: "01",
    area: "Pre-production & logistics",
    before:
      "Ideas start in phone notes, gear checklists live in separate to-do apps, and scripts sit in untitled documents.",
    after:
      "One canonical master record keeps raw ideas, manual call sheets, equipment checklists, and priority tasks permanently linked.",
  },
  {
    num: "02",
    area: "Multi-platform formatting",
    before:
      "Copying identical copy across five networks degrades quality, while rewriting everything in five upload tabs drains hours.",
    after:
      "Derive five channel-native adaptations from one master brief with live caption budgets, media checks, and feed previews.",
  },
  {
    num: "03",
    area: "Scheduling & recovery",
    before:
      "Static spreadsheets break across Daylight Saving shifts, and partial failures risk accidental duplicate uploads.",
    after:
      "Regional timezone scheduling normalized to UTC ISO, paired with an immutable ledger and per-channel Selective Retry.",
  },
];
