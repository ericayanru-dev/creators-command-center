
import React from "react";

export interface RaycastLightBeamsProps {
  className?: string;
}

/**
 * Volumetric raycast diagonal light beams grounded strictly in CCC-17 Official Blues
 * (#03055E Dark Blue, #38B6FF Middle Blue, #B0E9F4 Light Blue).
 * Layers directional studio shafts, soft radial bloom, and subtle micro-grain.
 */
export const RaycastLightBeams: React.FC<RaycastLightBeamsProps> = ({
  className = "",
}) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      {/* Primary Diagonal Raycast Beam (-16deg) */}
      <div
        className="absolute -top-40 left-1/2 h-[560px] w-[1380px] k360-prism-ray opacity-80 blur-[44px]"
        style={{ transform: "translateX(-54%) rotate(-16deg)" }}
      />

      {/* Secondary Narrow Specular Light Shaft (+18deg Cross Beam) */}
      <div
        className="absolute -top-32 left-1/2 h-[440px] w-[520px] opacity-35 blur-[56px]"
        style={{
          transform: "translateX(4%) rotate(18deg)",
          background:
            "linear-gradient(180deg, rgba(176,233,244,0.34) 0%, rgba(56,182,255,0.28) 42%, rgba(3,5,94,0) 85%)",
        }}
      />

      {/* Focused Top-Center Optical Crown Glow */}
      <div className="absolute -top-28 left-1/2 -translate-x-1/2 h-[320px] w-[720px] rounded-full bg-k360-blue/16 blur-[110px]" />

      {/* Crisp Diagonal Specular Hairlines */}
      <div
        className="absolute top-0 left-[22%] h-[480px] w-px opacity-25"
        style={{
          transform: "rotate(-16deg)",
          background:
            "linear-gradient(180deg, rgba(176,233,244,0.65) 0%, rgba(56,182,255,0.18) 55%, transparent 100%)",
        }}
      />

      <div
        className="absolute top-0 right-[24%] h-[440px] w-px opacity-20"
        style={{
          transform: "rotate(16deg)",
          background:
            "linear-gradient(180deg, rgba(176,233,244,0.55) 0%, rgba(56,182,255,0.15) 55%, transparent 100%)",
        }}
      />
    </div>
  );
};
