// src/hooks/useReceiptProcessor.ts

import { useCallback, useState } from "react";
import { runLocalOCR } from "../ocr/runLocalOCR";
import { checkHasInternet } from "../util/internetCheck";
import { useReceiptAi, CategoryType, ReceiptAIResult } from "./useReceiptAi";

type RunArgs = {
  imageUri: string;
  categories: CategoryType[];
};

export type ReceiptStage = "ocr" | "ai" | null;

export function useReceiptProcessor() {
  const { run: runAI } = useReceiptAi();

  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [stage, setStage] = useState<ReceiptStage>(null);

  const run = useCallback(
    async ({
      imageUri,
      categories,
    }: RunArgs): Promise<ReceiptAIResult | null> => {
      setIsRunning(true);
      setStage("ocr");
      setError(null);

      try {
        // 1️⃣ Run offline OCR
        const ocrResult = await runLocalOCR(imageUri);

        if (!ocrResult || ocrResult.textLines.length === 0) {
          return null;
        }

        // 2️⃣ Check internet
        const online = await checkHasInternet();
        if (!online) {
          return null;
        }

        // if (online) {
        //   return null;
        // }

        // 3️⃣ Run AI
        setStage("ai");
        const result = await runAI({
          categories,
          ocrData: ocrResult.textLines,
        });

        // Merge native dates and times into the AI result
        return {
          ...result,
          detectedDates: ocrResult.detectedDates,
          detectedTimes: ocrResult.detectedTimes,
        };
      } catch (e: any) {
        setError(e);
        throw e;
      } finally {
        setIsRunning(false);
        setStage(null);
      }
    },
    [runAI],
  );

  return {
    run,
    isRunning,
    error,
    stage,
  };
}
