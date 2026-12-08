import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    // Template keys (mapped to the new palette)
    text: "#0F172A",
    background: "#F8FAFC", // 60% dominant
    backgroundElement: "#FFFFFF", // cards / surfaces
    backgroundSelected: "#E2E8F0", // pressed / selected state
    textSecondary: "#64748B",

    // 30% secondary
    secondary: "#1E3A5F",
    secondaryForeground: "#FFFFFF",
    border: "#E2E8F0",

    // 10% accent
    accent: "#06B6D4",
    accentForeground: "#0B1220",

    // Attendance status
    present: "#16A34A",
    late: "#D97706",
    absent: "#DC2626",
  },
  dark: {
    // Template keys (mapped to the new palette)
    text: "#E2E8F0",
    background: "#0B1220", // 60% dominant
    backgroundElement: "#162033", // cards / surfaces
    backgroundSelected: "#243049", // pressed / selected state
    textSecondary: "#94A3B8",

    // 30% secondary
    secondary: "#162033",
    secondaryForeground: "#E2E8F0",
    border: "#243049",

    // 10% accent
    accent: "#22D3EE",
    accentForeground: "#0B1220",

    // Attendance status
    present: "#4ADE80",
    late: "#FBBF24",
    absent: "#F87171",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export type ThemeColors = { [K in keyof typeof Colors.light]: string };

export const InterFonts = {
  regular: "Inter_400Regular",
  medium: "Inter_500Medium",
  semibold: "Inter_600SemiBold",
  bold: "Inter_700Bold",
} as const;

export const Fonts = Platform.select({
  ios: {
    sans: InterFonts.regular,
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: InterFonts.regular,
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "var(--font-display)",
    serif: "var(--font-serif)",
    rounded: "var(--font-rounded)",
    mono: "var(--font-mono)",
  },
});

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
