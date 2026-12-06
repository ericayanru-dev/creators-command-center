
import type { Platform } from "@/types";

export interface FloatingSocialNode {
  id: Platform;
  label: string;
  positionClass: string;
  size: "sm" | "md" | "lg";
  rotateDeg: number;
  amplitude: number;
  duration: number;
  delay: number;
  depthOpacity: string;
}

/**
 * Spatial coordinates for Kreators360's five approved publishing platforms.
 * Positioned along the hero flanks so floating 3D objects frame the focal headline
 * without intersecting copy, CTAs, or the studio showcase.
 */
export const HERO_SOCIAL_NODES: FloatingSocialNode[] = [
  {
    id: "youtube",
    label: "YouTube",
    positionClass: "top-8 left-[4%] xl:left-[7%]",
    size: "lg",
    rotateDeg: -10,
    amplitude: 7,
    duration: 6.4,
    delay: 0,
    depthOpacity: "opacity-95",
  },
  {
    id: "tiktok",
    label: "TikTok",
    positionClass: "top-12 right-[5%] xl:right-[8%]",
    size: "md",
    rotateDeg: 11,
    amplitude: 6,
    duration: 7.1,
    delay: 0.6,
    depthOpacity: "opacity-90",
  },
  {
    id: "instagram",
    label: "Instagram",
    positionClass: "top-[210px] left-[2%] xl:left-[4%]",
    size: "md",
    rotateDeg: 8,
    amplitude: 8,
    duration: 6.8,
    delay: 1.1,
    depthOpacity: "opacity-85",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    positionClass: "top-[220px] right-[2.5%] xl:right-[5%]",
    size: "lg",
    rotateDeg: -8,
    amplitude: 6,
    duration: 7.5,
    delay: 0.3,
    depthOpacity: "opacity-95",
  },
  {
    id: "facebook",
    label: "Facebook",
    positionClass: "top-[360px] left-[7%] hidden xl:flex",
    size: "sm",
    rotateDeg: -6,
    amplitude: 5,
    duration: 6.2,
    delay: 1.4,
    depthOpacity: "opacity-75",
  },
];
