// ocr/normalize.ts

export type OCRBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

export type OCRItem = {
  text: string;
  box: OCRBox;
};

export type NormalizedLine = {
  label: string | null;
  value: number | null;
};

/**
 * -------------------------
 * Geometry helpers
 * -------------------------
 */

// Vertical center of a box (Vision uses bottom-left origin)
function centerY(box: OCRBox): number {
  return box.y + box.height / 2;
}

// Decide if two boxes belong to the same visual row
function sameRow(a: OCRBox, b: OCRBox, tolerance = 0.03): boolean {
  return Math.abs(centerY(a) - centerY(b)) <= tolerance;
}

// Clean label text (pure formatting, no semantics)
function normalizeLabel(text: string): string {
  return text.replace(/[:]/g, '').replace(/\s+/g, ' ').trim();
}

// Extract numeric value if present
function normalizeValue(text: string): number | null {
  const cleaned = text.replace(/[^0-9.]/g, '');
  const value = parseFloat(cleaned);
  return Number.isNaN(value) ? null : value;
}

/**
 * -------------------------
 * Row clustering (math only)
 * -------------------------
 */

function groupIntoRows(items: OCRItem[]): OCRItem[][] {
  const rows: OCRItem[][] = [];

  // Sort top → bottom for stability
  const sorted = [...items].sort((a, b) => centerY(b.box) - centerY(a.box));

  for (const item of sorted) {
    let placed = false;

    for (const row of rows) {
      if (sameRow(row[0].box, item.box)) {
        row.push(item);
        placed = true;
        break;
      }
    }

    if (!placed) {
      rows.push([item]);
    }
  }

  return rows;
}

/**
 * -------------------------
 * Main normalization logic
 * -------------------------
 */

export function normalizeReceipt(data: OCRItem[]): NormalizedLine[] {
  const rows = groupIntoRows(data);

  return rows.map(row => {
    // Sort left → right
    const ordered = row.sort((a, b) => a.box.x - b.box.x);

    const left = ordered.filter(i => i.box.x < 0.5);
    const right = ordered.filter(i => i.box.x >= 0.5);

    const labelText = left
      .map(i => i.text)
      .join(' ')
      .trim();
    const valueText = right
      .map(i => i.text)
      .join(' ')
      .trim();

    return {
      label: labelText ? normalizeLabel(labelText) : null,
      value: valueText ? normalizeValue(valueText) : null,
    };
  });
}
