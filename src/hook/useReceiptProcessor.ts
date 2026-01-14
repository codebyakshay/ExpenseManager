// src/hooks/useReceiptProcessor.ts

import { useCallback, useState } from "react";
import { runLocalOCR } from "../ocr/runLocalOCR";
import { useInternetCheck } from "./useInternetCheck";
import { useReceiptAi, CategoryType, ReceiptAIResult } from "./useReceiptAi";

type RunArgs = {
  imageUri: string;
  categories: CategoryType[];
};

export function useReceiptProcessor() {
  const { hasInternet } = useInternetCheck();
  const receiptAI = useReceiptAi();

  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const run = useCallback(
    async ({
      imageUri,
      categories,
    }: RunArgs): Promise<ReceiptAIResult | null> => {
      setIsRunning(true);
      setError(null);

      try {
        // 1️⃣ Run offline OCR
        const ocrLines = await runLocalOCR(imageUri);
        if (!ocrLines || ocrLines.length === 0) {
          return null;
        }

        // 2️⃣ Check internet
        const online = await hasInternet();
        if (!online) {
          return null;
        }

        // 3️⃣ Run AI
        const result = await receiptAI.run({
          categories,
          ocrData: ocrLines,
        });

        return result;
      } catch (e: any) {
        setError(e);
        throw e;
      } finally {
        setIsRunning(false);
      }
    },
    [hasInternet, receiptAI],
  );

  return {
    run,
    isRunning,
    error,
  };
}
