type OCRBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type OCRResult = {
  text: string;
  box: OCRBox;
  confidence?: number;
};

export function groupOCRIntoLines(
  ocrResults: OCRResult[],
  yThreshold = 0.015, // you can tune: 0.01–0.02
): string[] {
  if (!ocrResults || ocrResults.length === 0) return [];

  // 1. Sort top → bottom (higher y first)
  const sorted = [...ocrResults].sort((a, b) => b.box.y - a.box.y);

  const lines: OCRResult[][] = [];

  for (const item of sorted) {
    let placed = false;

    for (const line of lines) {
      const referenceY = line[0].box.y;

      if (Math.abs(referenceY - item.box.y) <= yThreshold) {
        line.push(item);
        placed = true;
        break;
      }
    }

    if (!placed) {
      lines.push([item]);
    }
  }

  // 2. Sort each line left → right and join text
  const textLines = lines.map(
    (line) =>
      line
        .sort((a, b) => a.box.x - b.box.x)
        .map((item) => item.text)
        .join("  "), // ← two spaces as requested
  );

  return textLines;
}

export function cleanOCRLines(lines: string[]): string[] {
  return lines.map((line) => line.trim().replace(/\s+/g, " ")).filter(Boolean);
}
