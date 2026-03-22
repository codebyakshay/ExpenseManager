// src/ocr/runLocalOCR.ts

import { NativeModules } from "react-native";
import { cleanOCRLines, groupOCRIntoLines } from "../util/groupOCRIntoLines";

const { VisionTextModule } = NativeModules;

export type LocalOCRResult = {
  textLines: string[];
  detectedDates?: string[];
  detectedTimes?: string[];
};

/**
 * Runs OCR fully offline and returns cleaned text lines and date/time metadata.
 * Returns null if OCR is unavailable or fails.
 */
export async function runLocalOCR(
  imageUri: string,
): Promise<LocalOCRResult | null> {
  if (!VisionTextModule) {
    return null;
  }

  return new Promise((resolve) => {
    try {
      VisionTextModule.recognizeText(imageUri, (result: any) => {
        if (!result?.ocrResults) {
          resolve(null);
          return;
        }

        const groupedLines = groupOCRIntoLines(result.ocrResults);
        const cleanedLines = cleanOCRLines(groupedLines);

        resolve({
          textLines: cleanedLines,
          detectedDates: result.detectedDates,
          detectedTimes: result.detectedTimes,
        });
      });
    } catch {
      resolve(null);
    }
  });
}
