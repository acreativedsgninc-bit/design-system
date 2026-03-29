// Design system color token data
export interface ColorToken {
  name: string;
  alias: string;
  darkTheme: string;
  lightTheme: string;
  description: string;
}

export const colorTokens: ColorToken[] = [
  // Accents - Blues
  {
    name: "accents [WIP]/blue/bahamas",
    alias: "accents/bahamas",
    darkTheme: "#00FFF0",
    lightTheme: "#00FFF0",
    description: "-"
  },
  {
    name: "accents [WIP]/blue/cornflower",
    alias: "accents/cornflower",
    darkTheme: "#65A3FF",
    lightTheme: "#65A3FF",
    description: "-"
  },
  
  // Accents - Greens
  {
    name: "accents [WIP]/green/aqua-mint",
    alias: "accents/aqua-mint",
    darkTheme: "#00FFB2",
    lightTheme: "#00FFB2",
    description: "-"
  },
  {
    name: "accents [WIP]/green/grass",
    alias: "accents/grass",
    darkTheme: "#1DBF00",
    lightTheme: "#1DBF00",
    description: "-"
  },
  {
    name: "accents [WIP]/green/lime",
    alias: "accents/lime",
    darkTheme: "#92FF08",
    lightTheme: "#92FF08",
    description: "-"
  },
  {
    name: "accents [WIP]/green/sea",
    alias: "accents/sea",
    darkTheme: "#05D999",
    lightTheme: "#05D999",
    description: "-"
  },
  
  // Accents - Orange
  {
    name: "accents [WIP]/orange/tangerine",
    alias: "accents/tangerine",
    darkTheme: "#FF8C00",
    lightTheme: "#FF8C00",
    description: "-"
  },
  
  // Accents - Pinks
  {
    name: "accents [WIP]/pink/coral",
    alias: "accents/coral",
    darkTheme: "#FF8A75",
    lightTheme: "#FF8A75",
    description: "-"
  },
  {
    name: "accents [WIP]/pink/magenta",
    alias: "accents/magenta",
    darkTheme: "#FF64DD",
    lightTheme: "#FF64DD",
    description: "-"
  },
  {
    name: "accents [WIP]/pink/peach",
    alias: "accents/peach",
    darkTheme: "#FFB19E",
    lightTheme: "#FFB19E",
    description: "-"
  },
  {
    name: "accents [WIP]/pink/powder",
    alias: "accents/powder",
    darkTheme: "#FF76D1",
    lightTheme: "#FF76D1",
    description: "-"
  },
  {
    name: "accents [WIP]/pink/rose",
    alias: "accents/rose",
    darkTheme: "#FF7A7A",
    lightTheme: "#FF7A7A",
    description: "-"
  },
  
  // Accents - Purples
  {
    name: "accents [WIP]/purple/lavender",
    alias: "accents/lavender",
    darkTheme: "#949EFF",
    lightTheme: "#949EFF",
    description: "-"
  },
  {
    name: "accents [WIP]/purple/orchid",
    alias: "accents/orchid",
    darkTheme: "#CB85FF",
    lightTheme: "#CB85FF",
    description: "-"
  },
  {
    name: "accents [WIP]/purple/plum",
    alias: "accents/plum",
    darkTheme: "#AA7CFF",
    lightTheme: "#AA7CFF",
    description: "-"
  },
  {
    name: "accents [WIP]/purple/violet",
    alias: "accents/violet",
    darkTheme: "#7D6CFF",
    lightTheme: "#7D6CFF",
    description: "-"
  },
  
  // Base - Border
  {
    name: "base/border/default",
    alias: "base/border-default",
    darkTheme: "#333333",
    lightTheme: "#E6E6E6",
    description: "-"
  },
  {
    name: "base/border/highlight",
    alias: "base/border-highlight",
    darkTheme: "#666666",
    lightTheme: "#D9D9D9",
    description: "-"
  },
  {
    name: "base/border/inverse",
    alias: "base/border-inverse",
    darkTheme: "#FFFFFF",
    lightTheme: "#1A1A1A",
    description: "-"
  },
  {
    name: "base/border/muted",
    alias: "base/border-muted",
    darkTheme: "#1A1A1A",
    lightTheme: "#F5F5F5",
    description: "-"
  },
  {
    name: "base/border/neutral",
    alias: "base/border-neutral",
    darkTheme: "#4D4D4D",
    lightTheme: "#CCCCCC",
    description: "-"
  },
  {
    name: "base/border/secondary",
    alias: "base/border-secondary",
    darkTheme: "#262626",
    lightTheme: "#F0F0F0",
    description: "-"
  },
  {
    name: "base/border/static-dark",
    alias: "base/border-static-dark",
    darkTheme: "#333333",
    lightTheme: "#333333",
    description: "-"
  },
  {
    name: "base/border/static-light",
    alias: "base/border-static-light",
    darkTheme: "#E6E6E6",
    lightTheme: "#E6E6E6",
    description: "-"
  },
  {
    name: "base/border/transparent-static-dark",
    alias: "base/border-transparent-static-dark",
    darkTheme: "rgba(0, 0, 0, 0.4)",
    lightTheme: "rgba(0, 0, 0, 0.4)",
    description: "-"
  },
  {
    name: "base/border/transparent-static-light",
    alias: "base/border-transparent-static-light",
    darkTheme: "rgba(255, 255, 255, 0.1)",
    lightTheme: "rgba(255, 255, 255, 0.1)",
    description: "-"
  },
  
  // Base - Effects
  {
    name: "base/effects/default",
    alias: "base/effects-default",
    darkTheme: "rgba(0, 0, 0, 0.3)",
    lightTheme: "rgba(0, 0, 0, 0.1)",
    description: "-"
  },
  {
    name: "base/effects/emphasis",
    alias: "base/effects-emphasis",
    darkTheme: "rgba(0, 0, 0, 0.6)",
    lightTheme: "rgba(0, 0, 0, 0.2)",
    description: "-"
  },
  {
    name: "base/effects/gold-dark",
    alias: "base/effects-gold-dark",
    darkTheme: "rgba(255, 215, 0, 0.2)",
    lightTheme: "rgba(255, 215, 0, 0.1)",
    description: "-"
  },
  {
    name: "base/effects/gold-light",
    alias: "base/effects-gold-light",
    darkTheme: "rgba(255, 215, 0, 0.1)",
    lightTheme: "rgba(255, 215, 0, 0.05)",
    description: "-"
  },
  {
    name: "base/effects/highlight",
    alias: "base/effects-highlight",
    darkTheme: "rgba(255, 255, 255, 0.1)",
    lightTheme: "rgba(0, 0, 0, 0.05)",
    description: "-"
  },
  {
    name: "base/effects/inverse",
    alias: "base/effects-inverse",
    darkTheme: "rgba(255, 255, 255, 0.3)",
    lightTheme: "rgba(0, 0, 0, 0.3)",
    description: "-"
  },
  {
    name: "base/effects/muted",
    alias: "base/effects-muted",
    darkTheme: "rgba(0, 0, 0, 0.1)",
    lightTheme: "rgba(0, 0, 0, 0.03)",
    description: "-"
  },
  {
    name: "base/effects/neutral",
    alias: "base/effects-neutral",
    darkTheme: "rgba(0, 0, 0, 0.2)",
    lightTheme: "rgba(0, 0, 0, 0.05)",
    description: "-"
  },
  {
    name: "base/effects/static-dark",
    alias: "base/effects-static-dark",
    darkTheme: "rgba(0, 0, 0, 0.3)",
    lightTheme: "rgba(0, 0, 0, 0.3)",
    description: "-"
  },
  {
    name: "base/effects/static-light",
    alias: "base/effects-static-light",
    darkTheme: "rgba(255, 255, 255, 0.1)",
    lightTheme: "rgba(255, 255, 255, 0.1)",
    description: "-"
  },
  
  // Base - Surface
  {
    name: "base/surface/backdrop",
    alias: "base/surface-backdrop",
    darkTheme: "rgba(0, 0, 0, 0.8)",
    lightTheme: "rgba(0, 0, 0, 0.5)",
    description: "-"
  },
  {
    name: "base/surface/default",
    alias: "base/surface-default",
    darkTheme: "#1A1A1A",
    lightTheme: "#FFFFFF",
    description: "-"
  },
  {
    name: "base/surface/elevated",
    alias: "base/surface-elevated",
    darkTheme: "#262626",
    lightTheme: "#FFFFFF",
    description: "-"
  },
  {
    name: "base/surface/emphasis",
    alias: "base/surface-emphasis",
    darkTheme: "#4D4D4D",
    lightTheme: "#CCCCCC",
    description: "-"
  },
  {
    name: "base/surface/highlight",
    alias: "base/surface-highlight",
    darkTheme: "#333333",
    lightTheme: "#F5F5F5",
    description: "-"
  },
  {
    name: "base/surface/inverse",
    alias: "base/surface-inverse",
    darkTheme: "#FFFFFF",
    lightTheme: "#1A1A1A",
    description: "-"
  },
  {
    name: "base/surface/muted",
    alias: "base/surface-muted",
    darkTheme: "#0D0D0D",
    lightTheme: "#FAFAFA",
    description: "-"
  },
  {
    name: "base/surface/neutral",
    alias: "base/surface-neutral",
    darkTheme: "#404040",
    lightTheme: "#E6E6E6",
    description: "-"
  },
  {
    name: "base/surface/secondary",
    alias: "base/surface-secondary",
    darkTheme: "#202020",
    lightTheme: "#F8F8F8",
    description: "-"
  },
  {
    name: "base/surface/static-dark",
    alias: "base/surface-static-dark",
    darkTheme: "#1A1A1A",
    lightTheme: "#1A1A1A",
    description: "-"
  },
  {
    name: "base/surface/static-light",
    alias: "base/surface-static-light",
    darkTheme: "#FFFFFF",
    lightTheme: "#FFFFFF",
    description: "-"
  },
  {
    name: "base/surface/tertiary",
    alias: "base/surface-tertiary",
    darkTheme: "#2D2D2D",
    lightTheme: "#F0F0F0",
    description: "-"
  },
  {
    name: "base/surface/transparent",
    alias: "base/surface-transparent",
    darkTheme: "rgba(255, 255, 255, 0)",
    lightTheme: "rgba(0, 0, 0, 0)",
    description: "-"
  },
  
  // Base - Text
  {
    name: "base/text/default",
    alias: "base/text-default",
    darkTheme: "#FFFFFF",
    lightTheme: "#1A1A1A",
    description: "-"
  },
  {
    name: "base/text/disabled",
    alias: "base/text-disabled",
    darkTheme: "#666666",
    lightTheme: "#B3B3B3",
    description: "-"
  },
  {
    name: "base/text/emphasis",
    alias: "base/text-emphasis",
    darkTheme: "#FFFFFF",
    lightTheme: "#000000",
    description: "-"
  },
  {
    name: "base/text/muted",
    alias: "base/text-muted",
    darkTheme: "#999999",
    lightTheme: "#808080",
    description: "-"
  },
  {
    name: "base/text/neutral",
    alias: "base/text-neutral",
    darkTheme: "#CCCCCC",
    lightTheme: "#666666",
    description: "-"
  },
  {
    name: "base/text/static-dark",
    alias: "base/text-static-dark",
    darkTheme: "#1A1A1A",
    lightTheme: "#1A1A1A",
    description: "-"
  },
  {
    name: "base/text/static-light",
    alias: "base/text-static-light",
    darkTheme: "#FFFFFF",
    lightTheme: "#FFFFFF",
    description: "-"
  },
  
  // State - Border
  {
    name: "state/border/brand",
    alias: "state/border-brand",
    darkTheme: "#7D6CFF",
    lightTheme: "#5E4DCC",
    description: "-"
  },
  {
    name: "state/border/critical",
    alias: "state/border-critical",
    darkTheme: "#FF7A7A",
    lightTheme: "#CC5555",
    description: "-"
  },
  {
    name: "state/border/info",
    alias: "state/border-info",
    darkTheme: "#65A3FF",
    lightTheme: "#4D82CC",
    description: "-"
  },
  {
    name: "state/border/live",
    alias: "state/border-live",
    darkTheme: "#FF64DD",
    lightTheme: "#CC50B0",
    description: "-"
  },
  {
    name: "state/border/success",
    alias: "state/border-success",
    darkTheme: "#05D999",
    lightTheme: "#04AD7A",
    description: "-"
  },
  {
    name: "state/border/warning",
    alias: "state/border-warning",
    darkTheme: "#FF8C00",
    lightTheme: "#CC7000",
    description: "-"
  },
  
  // State - Surface
  {
    name: "state/surface/brand/default",
    alias: "state/surface-brand-default",
    darkTheme: "#7D6CFF",
    lightTheme: "#5E4DCC",
    description: "-"
  },
  {
    name: "state/surface/critical/default",
    alias: "state/surface-critical-default",
    darkTheme: "#FF7A7A",
    lightTheme: "#CC5555",
    description: "-"
  },
  {
    name: "state/surface/critical/secondary",
    alias: "state/surface-critical-secondary",
    darkTheme: "rgba(255, 122, 122, 0.2)",
    lightTheme: "rgba(204, 85, 85, 0.1)",
    description: "-"
  },
  {
    name: "state/surface/info/default",
    alias: "state/surface-info-default",
    darkTheme: "#65A3FF",
    lightTheme: "#4D82CC",
    description: "-"
  },
  {
    name: "state/surface/info/secondary",
    alias: "state/surface-info-secondary",
    darkTheme: "rgba(101, 163, 255, 0.2)",
    lightTheme: "rgba(77, 130, 204, 0.1)",
    description: "-"
  },
  {
    name: "state/surface/live/default",
    alias: "state/surface-live-default",
    darkTheme: "#FF64DD",
    lightTheme: "#CC50B0",
    description: "-"
  },
  {
    name: "state/surface/success/content",
    alias: "state/surface-success-content",
    darkTheme: "#1DBF00",
    lightTheme: "#169900",
    description: "-"
  },
  {
    name: "state/surface/success/default",
    alias: "state/surface-success-default",
    darkTheme: "#05D999",
    lightTheme: "#04AD7A",
    description: "-"
  },
  {
    name: "state/surface/success/secondary",
    alias: "state/surface-success-secondary",
    darkTheme: "rgba(5, 217, 153, 0.2)",
    lightTheme: "rgba(4, 173, 122, 0.1)",
    description: "-"
  },
  {
    name: "state/surface/warning/default",
    alias: "state/surface-warning-default",
    darkTheme: "#FF8C00",
    lightTheme: "#CC7000",
    description: "-"
  },
  {
    name: "state/surface/warning/secondary",
    alias: "state/surface-warning-secondary",
    darkTheme: "rgba(255, 140, 0, 0.2)",
    lightTheme: "rgba(204, 112, 0, 0.1)",
    description: "-"
  },
  
  // State - Text
  {
    name: "state/text/brand",
    alias: "state/text-brand",
    darkTheme: "#949EFF",
    lightTheme: "#5E4DCC",
    description: "-"
  },
  {
    name: "state/text/critical",
    alias: "state/text-critical",
    darkTheme: "#FF7A7A",
    lightTheme: "#CC5555",
    description: "-"
  },
  {
    name: "state/text/info",
    alias: "state/text-info",
    darkTheme: "#65A3FF",
    lightTheme: "#4D82CC",
    description: "-"
  },
  {
    name: "state/text/live",
    alias: "state/text-live",
    darkTheme: "#FF64DD",
    lightTheme: "#CC50B0",
    description: "-"
  },
  {
    name: "state/text/success",
    alias: "state/text-success",
    darkTheme: "#05D999",
    lightTheme: "#04AD7A",
    description: "-"
  },
  {
    name: "state/text/warning",
    alias: "state/text-warning",
    darkTheme: "#FF8C00",
    lightTheme: "#CC7000",
    description: "-"
  }
];
