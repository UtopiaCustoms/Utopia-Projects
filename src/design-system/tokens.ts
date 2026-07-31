export const semanticColorTokens = [
  "background",
  "surface",
  "surface-subtle",
  "foreground",
  "primary",
  "secondary",
  "accent",
  "muted",
  "border",
  "success",
  "warning",
  "danger",
  "inverse",
  "focus",
] as const;

export type SemanticColorToken = (typeof semanticColorTokens)[number];

export const spacingTokens = [0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24] as const;
export type SpacingToken = (typeof spacingTokens)[number];

export const radiusTokens = ["sm", "md", "lg", "xl", "pill"] as const;
export type RadiusToken = (typeof radiusTokens)[number];

export const elevationTokens = ["low", "medium", "high", "focus"] as const;
export type ElevationToken = (typeof elevationTokens)[number];
