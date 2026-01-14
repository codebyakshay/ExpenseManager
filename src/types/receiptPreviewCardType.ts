import { ImageObject } from "@dariyd/react-native-document-scanner";
import { Dispatch, SetStateAction } from "react";

export interface ReceiptPreviewCardType {
  imageData: ImageObject | null;
  onImageSelected: (image: ImageObject) => void;

  textExtractStatus: "pending" | "complete";
}
