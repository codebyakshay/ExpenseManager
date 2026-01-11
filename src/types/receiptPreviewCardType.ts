import { ImageObject } from "@dariyd/react-native-document-scanner";
import { Dispatch, SetStateAction } from "react";

export interface ReceiptPreviewCardType {
  imageData: ImageObject | null;
  setImageData: Dispatch<SetStateAction<ImageObject | null>>;

  setExtractedTextOCR: Dispatch<SetStateAction<string | null>>;

  setIsTextExtracting: Dispatch<SetStateAction<boolean>>;
}
