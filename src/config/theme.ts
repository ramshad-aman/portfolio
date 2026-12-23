export type ColorTheme =
  | "green"
  | "blue"
  | "purple"
  | "red"
  | "orange"
  | "pink"
  | "cyan"
  | "rainbow";

export type WindowStyle =
  | "modern"
  | "retro"
  | "minimal"
  | "glass"
  | "neon"
  | "matrix"
  | "cyberpunk"
  | "gradient"
  | "vaporwave"
  | "paper";

export interface ThemeTokens {
  name: string;
  primaryRgb: string;
  primaryHex: string;
  accentHex: string;
  swatchBg: string;
  textClass: string;
  textHoverClass: string;
  bgClass: string;
  bgSoftClass: string;
  borderClass: string;
  borderStrongClass: string;
  ringClass: string;
  dotClass: string;
  shadowStyle: string;
}

export const COLOR_THEMES: Record<ColorTheme, ThemeTokens> = {
  green: {
    name: "Emerald",
    primaryRgb: "34, 197, 94",
    primaryHex: "#22c55e",
    accentHex: "#15803d",
    swatchBg: "rgb(34, 197, 94)",
    textClass: "text-green-400",
    textHoverClass: "hover:text-green-400",
    bgClass: "bg-green-500",
    bgSoftClass: "bg-green-500/10",
    borderClass: "border-green-500/25",
    borderStrongClass: "border-green-500",
    ringClass: "ring-green-400",
    dotClass: "bg-green-500",
    shadowStyle: "0 0 24px rgba(34, 197, 94, 0.25)",
  },
  blue: {
    name: "Cobalt",
    primaryRgb: "59, 130, 246",
    primaryHex: "#3b82f6",
    accentHex: "#1d4ed8",
    swatchBg: "rgb(59, 130, 246)",
    textClass: "text-blue-400",
    textHoverClass: "hover:text-blue-400",
    bgClass: "bg-blue-500",
    bgSoftClass: "bg-blue-500/10",
    borderClass: "border-blue-500/25",
    borderStrongClass: "border-blue-500",
    ringClass: "ring-blue-400",
    dotClass: "bg-blue-500",
    shadowStyle: "0 0 24px rgba(59, 130, 246, 0.25)",
  },
  purple: {
    name: "Violet",
    primaryRgb: "168, 85, 247",
    primaryHex: "#a855f7",
    accentHex: "#7e22ce",
    swatchBg: "rgb(168, 85, 247)",
    textClass: "text-purple-400",
    textHoverClass: "hover:text-purple-400",
    bgClass: "bg-purple-500",
    bgSoftClass: "bg-purple-500/10",
    borderClass: "border-purple-500/25",
    borderStrongClass: "border-purple-500",
    ringClass: "ring-purple-400",
    dotClass: "bg-purple-500",
    shadowStyle: "0 0 24px rgba(168, 85, 247, 0.25)",
  },
  red: {
    name: "Crimson",
    primaryRgb: "239, 68, 68",
    primaryHex: "#ef4444",
    accentHex: "#b91c1c",
    swatchBg: "rgb(239, 68, 68)",
    textClass: "text-red-400",
    textHoverClass: "hover:text-red-400",
    bgClass: "bg-red-500",
    bgSoftClass: "bg-red-500/10",
    borderClass: "border-red-500/25",
    borderStrongClass: "border-red-500",
    ringClass: "ring-red-400",
    dotClass: "bg-red-500",
    shadowStyle: "0 0 24px rgba(239, 68, 68, 0.25)",
  },
  orange: {
    name: "Amber",
    primaryRgb: "249, 115, 22",
    primaryHex: "#f97316",
    accentHex: "#c2410c",
    swatchBg: "rgb(249, 115, 22)",
    textClass: "text-orange-400",
    textHoverClass: "hover:text-orange-400",
    bgClass: "bg-orange-500",
    bgSoftClass: "bg-orange-500/10",
    borderClass: "border-orange-500/25",
    borderStrongClass: "border-orange-500",
    ringClass: "ring-orange-400",
    dotClass: "bg-orange-500",
    shadowStyle: "0 0 24px rgba(249, 115, 22, 0.25)",
  },
  pink: {
    name: "Rose",
    primaryRgb: "236, 72, 153",
    primaryHex: "#ec4899",
    accentHex: "#be185d",
    swatchBg: "rgb(236, 72, 153)",
    textClass: "text-pink-400",
    textHoverClass: "hover:text-pink-400",
    bgClass: "bg-pink-500",
    bgSoftClass: "bg-pink-500/10",
    borderClass: "border-pink-500/25",
    borderStrongClass: "border-pink-500",
    ringClass: "ring-pink-400",
    dotClass: "bg-pink-500",
    shadowStyle: "0 0 24px rgba(236, 72, 153, 0.25)",
  },
  cyan: {
    name: "Cyan",
    primaryRgb: "34, 211, 238",
    primaryHex: "#22d3ee",
    accentHex: "#0891b2",
    swatchBg: "rgb(34, 211, 238)",
    textClass: "text-cyan-400",
    textHoverClass: "hover:text-cyan-400",
    bgClass: "bg-cyan-500",
    bgSoftClass: "bg-cyan-500/10",
    borderClass: "border-cyan-500/25",
    borderStrongClass: "border-cyan-500",
    ringClass: "ring-cyan-400",
    dotClass: "bg-cyan-500",
    shadowStyle: "0 0 24px rgba(34, 211, 238, 0.25)",
  },
  rainbow: {
    name: "Prism",
    primaryRgb: "139, 92, 246",
    primaryHex: "#8b5cf6",
    accentHex: "#ec4899",
    swatchBg: "linear-gradient(135deg, #22c55e, #3b82f6, #ec4899)",
    textClass: "text-violet-400",
    textHoverClass: "hover:text-violet-400",
    bgClass: "bg-violet-500",
    bgSoftClass: "bg-violet-500/10",
    borderClass: "border-violet-500/25",
    borderStrongClass: "border-violet-500",
    ringClass: "ring-violet-400",
    dotClass: "bg-violet-500",
    shadowStyle: "0 0 24px rgba(139, 92, 246, 0.3)",
  },
};

export const WINDOW_STYLES: WindowStyle[] = [
  "modern",
  "retro",
  "minimal",
  "glass",
  "neon",
  "matrix",
  "cyberpunk",
  "gradient",
  "vaporwave",
  "paper",
];
