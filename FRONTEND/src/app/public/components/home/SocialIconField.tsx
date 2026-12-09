
import React from "react";
import { HERO_SOCIAL_NODES } from "./social-icons";
import { SocialIcon3D } from "./SocialIcon3D";

export interface SocialIconFieldProps {
  className?: string;
}

/**
 * Spatial constellation of 3D-depth platform emblems framing the Kreators360 hero.
 * Hidden on narrow mobile viewports so primary typography stays uncluttered.
 */
export const SocialIconField: React.FC<SocialIconFieldProps> = ({
  className = "",
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 mx-auto max-w-[1360px] hidden lg:block overflow-visible select-none ${className}`}
    >
      {HERO_SOCIAL_NODES.map((node) => (
        <SocialIcon3D key={node.id} node={node} />
      ))}
    </div>
  );
};
