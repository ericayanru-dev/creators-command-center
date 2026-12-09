
"use client";

import React from "react";
import { IsometricGridBackdrop } from "./IsometricGridBackdrop";
import { HeroStudioComposition } from "./HeroStudioComposition";
import { RaycastLightBeams } from "./RaycastLightBeams";
import { SocialIconField } from "./SocialIconField";
import { HeroContent } from "./HeroContent";

/**
 * Modular Kreators360 Homepage Hero composition:
 * Atmospheric backdrop + Volumetric RaycastLightBeams
 * + Floating 3D SocialIconField + Centered HeroContent
 * + Interactive Dual-Pane HeroStudioComposition.
 */
export const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-k360-obsidian text-white pt-14 pb-20 sm:pt-20 sm:pb-24">
      <IsometricGridBackdrop showPrismRay={false} />
      <RaycastLightBeams />
      <SocialIconField />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 space-y-14">
        <HeroContent />
        <HeroStudioComposition />
      </div>
    </section>
  );
};
