export function capitalize(text: string): string {
  if (!text) return "";

  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function extractFirstName(fullName: string | null): string | null {
  if (!fullName) return null;

  // Normalize spacing
  const normalized = fullName.trim().replace(/\s+/g, " ");

  const parts = normalized.split(" ");

  if (!parts.length) return null;

  // Remove titles if you want (optional)
  const blocked = new Set(["mr", "mrs", "ms", "dr", "prof"]);

  const first = parts.find((p) => p && !blocked.has(p.toLowerCase()));

  return first ?? null;
}

export function truncate(text: string, length: number): string {
  if (!text) return "";
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}
