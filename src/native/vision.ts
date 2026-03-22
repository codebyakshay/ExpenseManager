// src/native/vision.ts
import { NativeModules } from "react-native";

const { VisionTextModule } = NativeModules;

export function recognizeTextFromImage(uri: string): Promise<any> {
  return new Promise((resolve, reject) => {
    if (!VisionTextModule) {
      reject(new Error("VisionTextModule not linked"));
      return;
    }

    VisionTextModule.recognizeText(uri, (result: any) => {
      if (!result) {
        reject(new Error("Empty OCR result"));
      } else {
        resolve(result);
      }
    });
  });
}
