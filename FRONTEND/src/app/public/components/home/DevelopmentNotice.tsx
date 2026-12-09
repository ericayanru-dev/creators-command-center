
import React from "react";
import { Info } from "lucide-react";

export interface DevelopmentNoticeProps {
  title?: string;
  description?: string;
  compact?: boolean;
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Transparent active-development disclosure.
 *
 * Uses the official Warning System:
 * - Warning accent: #B7791F
 * - Warning background: #FFF8E7
 *
 * Supports dark and light variants for different page surfaces.
 */
export const DevelopmentNotice: React.FC<DevelopmentNoticeProps> = ({
  title = "Active Development Notice",
  description = "Kreators360 is currently under active development. Features, third-party integrations, and policies continue to evolve, and you may encounter technical issues, service interruptions, incomplete capabilities, or data inconsistencies while using the platform. Nothing in this notice is intended to limit rights or responsibilities that cannot be waived under applicable law.",
  compact = false,
  variant = "dark",
  className = "",
}) => {
  const isDark = variant === "dark";

  return (
    <div
      role="note"
      aria-label={title}
      className={`rounded-[14px] border ${
        isDark
          ? "border-k360-warning/35 bg-k360-warning/[0.08] backdrop-blur-md"
          : "border-k360-warning/30 bg-k360-warning-bg"
      } ${compact ? "px-5 py-4" : "p-6"} text-left ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] ${
            isDark
              ? "border border-k360-warning/40 bg-k360-warning/18 text-k360-warning-bg"
              : "border border-k360-warning/25 bg-k360-white text-k360-warning"
          }`}
        >
          <Info className="h-4 w-4" />
        </span>

        <div className="space-y-1">
          <h3
            className={`text-[13px] font-semibold tracking-[0.01em] ${
              isDark ? "text-k360-warning-bg" : "text-k360-ink"
            }`}
          >
            {title}
          </h3>

          <p
            className={`text-[14px] leading-[1.6] ${
              isDark ? "text-white/75" : "text-k360-slate"
            }`}
          >
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};
