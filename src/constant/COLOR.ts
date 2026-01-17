export const color = {
  light: {
    // ===== BACKGROUNDS =====
    PrimaryBackground: "#FFFFFF", // main screen background
    SecondaryBackground: "#F6F7F8", // subtle panels / sections
    TertiaryBackground: "#EEF2F6", // login gradient soft center
    CardSurface: "#F9FAFB", // cards, lists, sheets

    // ===== BORDERS / DIVIDERS =====
    BorderSubtle: "#E5E7EB",
    BorderFocus: "#138AEC", // blue outline / focus ring
    Divider: "#E5E7EB",

    // ===== TEXT =====
    PrimaryText: "#111827", // headings
    SecondaryText: "#6B7280", // labels, helper text
    TertiaryText: "#9CA3AF", // hints, captions
    TextOnPrimary: "#909090ff", // text on blue buttons

    // ===== BRAND / ACTION BLUES =====
    PrimaryBlue: "#4C8DF6", // Authenticate button fill
    PrimaryBluePressed: "#3B82F6", // pressed / active state
    PrimaryBlueAccent: "#138AEC", // icons, focus, highlights
    PrimaryBlueSoft: "#DCEBFF", // ripples / rings / glow

    // ===== ICONS =====
    IconPrimary: "#138AEC",
    IconSecondary: "#6B7280",
    IconDisabled: "#9CA3AF",

    // ===== STATUS =====
    SuccessSynced: "#22C55E",
    Warning: "#F59E0B",
    Error: "#EF4444",
    Golden: "#FFD700",

    // ===== OVERLAYS / EFFECTS =====
    OverlayLight: "rgba(17, 24, 39, 0.04)",
    ShadowColor: "rgba(0, 0, 0, 0.6)",
  },

  dark: {
    // ===== BACKGROUNDS =====
    PrimaryBackground: "#101A22", // main dark background
    SecondaryBackground: "#252E36", // sections
    TertiaryBackground: "#1A232B", // subtle elevation
    CardSurface: "#283139", // cards

    // ===== BORDERS / DIVIDERS =====
    BorderSubtle: "#2E3A44",
    BorderFocus: "#138AEC",
    Divider: "#2E3A44",

    // ===== TEXT =====
    PrimaryText: "#F6F7F8",
    SecondaryText: "#B4BAC0",
    TertiaryText: "#8A949E",
    TextOnPrimary: "#909090ff",

    // ===== BRAND / ACTION BLUES =====
    PrimaryBlue: "#4C8DF6",
    PrimaryBluePressed: "#3B82F6",
    PrimaryBlueAccent: "#138AEC",
    PrimaryBlueSoft: "rgba(19, 138, 236, 0.25)",

    // ===== ICONS =====
    IconPrimary: "#138AEC",
    IconSecondary: "#B4BAC0",
    IconDisabled: "#6B7280",

    // ===== STATUS =====
    SuccessSynced: "#22C55E",
    Warning: "#F59E0B",
    Error: "#EF4444",
    Golden: "#FFD700",

    // ===== OVERLAYS / EFFECTS =====
    OverlayDark: "rgba(0, 0, 0, 0.35)",
    ShadowColor: "rgba(0, 0, 0, 0.6)",
  } as const,
};
