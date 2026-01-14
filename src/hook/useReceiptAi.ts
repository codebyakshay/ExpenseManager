// src/hooks/useReceiptAI.ts

import { useCallback, useState } from "react";
import { getApp } from "@react-native-firebase/app";
import { getAI, getGenerativeModel, Schema } from "@react-native-firebase/ai";

export type CategoryType = {
  category_id: number;
  category_name: string;
};

export type ReceiptAIResult = {
  vendor_name: string;
  category_name: string;
  category_id: number;
  confidence: number;
};

type RunArgs = {
  categories: CategoryType[];
  ocrData: string[];
};

export function useReceiptAi() {
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [result, setResult] = useState<ReceiptAIResult | null>(null);

  const run = useCallback(async ({ categories, ocrData }: RunArgs) => {
    setIsRunning(true);
    setError(null);

    try {
      const app = getApp();
      const ai = getAI(app);

      const jsonSchema = Schema.object({
        properties: {
          vendor_name: Schema.string(),
          category_name: Schema.string(),
          category_id: Schema.number(),
          confidence: Schema.number(),
        },
      });

      const model = getGenerativeModel(ai, {
        model: "gemini-2.5-flash-lite",
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: jsonSchema,
        },
      });

      const prompt = `
        You are a strict information extraction engine.
        You do not explain your reasoning.
        You only return valid JSON that matches the schema exactly.

        Rules:
        - Vendor name should be the most likely business or shop name.
        - Prefer names appearing near the top of the receipt.
        - Ignore GST numbers, addresses, invoice numbers, and line items.

        Allowed categories:
        ${categories
          .map((c) => `${c.category_id}: ${c.category_name}`)
          .join("\n")}

        Receipt text lines:
        ${ocrData.join("\n")}

        Return JSON in this exact format:
        {
        "vendor_name": string,
        "category_name": string,
        "category_id": number,
        "confidence": number
        }
        `;

      const response = await model.generateContent(prompt);
      const parsed: ReceiptAIResult = JSON.parse(response.response.text());

      setResult(parsed);
      return parsed; // 🔑 IMPORTANT: still returns JSON
    } catch (e: any) {
      setError(e);
      throw e;
    } finally {
      setIsRunning(false);
    }
  }, []);

  return {
    run,
    result,
    isRunning,
    error,
  };
}
