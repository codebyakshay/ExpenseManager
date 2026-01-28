import { ColorValue } from "react-native";

/**
 * Converts hex color to rgba with alpha derived from percentage
 * @param hex - Hex color string ("#ffffff" or "ffffff")
 * @param percent - Alpha percentage (0–100)
 */
export function hexToRgbaFromPercent(hex: string, percent: number): ColorValue {
  // Clamp percent to 0–100
  const safePercent = Math.max(0, Math.min(100, percent));
  const alpha = safePercent / 100;

  // Remove "#" if present
  const normalizedHex = hex.replace("#", "");

  // Support shorthand hex (e.g. "fff")
  const fullHex =
    normalizedHex.length === 3
      ? normalizedHex
          .split("")
          .map((c) => c + c)
          .join("")
      : normalizedHex;

  const r = parseInt(fullHex.substring(0, 2), 16);
  const g = parseInt(fullHex.substring(2, 4), 16);
  const b = parseInt(fullHex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
