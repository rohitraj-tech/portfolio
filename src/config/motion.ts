const enabled = "(prefers-reduced-motion: no-preference)";

export const motion = {
  enabled,
  desktop: `${enabled} and (min-width: 768px) and (hover: hover) and (pointer: fine)`,
  ease: "power3.out",
  stagger: 0.12,
  revealDuration: 0.8,
  scrollLerp: 0.12,
  magneticStrength: 0.12,
  magneticLimit: 7,
} as const;
