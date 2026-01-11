import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { fs, sp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import { Aperture, Crop, Dot } from "lucide-react-native";
import { launchScanner } from "@dariyd/react-native-document-scanner";
import { styles } from "./styles";
import { useVisionText } from "../../../hook/useVisionText";
import { ReceiptPreviewCardType } from "../../../types/receiptPreviewCardType";

type TextExtractStatus = "pending" | "complete";
const textExtractStatus: TextExtractStatus = "complete";

export default function ReceiptPreviewCard({
  imageData,
  setImageData,
  setExtractedTextOCR,
  setIsTextExtracting,
}: ReceiptPreviewCardType) {
  //

  const isDark = useColorScheme() === "dark";

  async function launchDocScanner() {
    try {
      // 1. Fix "maxNumDocuments" error by casting to 'any'
      const options: any = {
        quality: 0.9,
        maxNumDocuments: 1, // Only 1 receipt
        includeBase64: false,
      };

      const result = await launchScanner(options);

      // 2. Fix "status" and "undefined" errors with safe optional chaining
      // Note: If 'status' is missing from types, we check images length directly
      if (result && result.images && result.images.length > 0) {
        const cleanReceiptImage = result.images[0];
        setImageData(cleanReceiptImage);
      } else {
        console.log("User cancelled or no image captured");
      }
    } catch (error) {
      console.error("Scanner Error:", error);
    }
  }

  function getStatusColor(isDark: boolean, status: TextExtractStatus) {
    if (isDark) {
      return status === "complete"
        ? color.dark.SuccessSynced
        : color.dark.Warning;
    }

    return status === "complete"
      ? color.light.SuccessSynced
      : color.light.Warning;
  }

  return (
    <View style={styles.receiptPreviewCardContainer}>
      <View style={styles.receiptImageContaienr}>
        {imageData?.uri && (
          <Image
            style={styles.receiptImageStyle}
            source={{
              uri: imageData?.uri,
            }}
            resizeMode="cover"
          />
        )}
      </View>

      <View style={styles.overlayContainer}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          {imageData?.uri && (
            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Dot
                size={fs * 40}
                color={getStatusColor(isDark, textExtractStatus)}
              />
              <Text
                style={{
                  color: isDark
                    ? color.dark.PrimaryText
                    : color.light.PrimaryText,

                  fontWeight: "600",
                }}
              >
                Data{" "}
                {textExtractStatus === "pending" ? "Extracting" : "Extracted"}
              </Text>
            </View>
          )}

          <TouchableOpacity
            style={styles.takeReceiptBtnContainer}
            onPress={() => launchDocScanner()}
          >
            {imageData?.uri ? (
              <Crop
                size={sp * 6}
                color={isDark ? color.dark.Warning : color.light.Warning}
              />
            ) : (
              <Aperture
                size={sp * 6}
                color={isDark ? color.dark.Warning : color.light.Warning}
              />
            )}

            <Text
              style={{
                color: isDark ? color.dark.Warning : color.light.Warning,
                fontWeight: "600",
              }}
            >
              {imageData?.uri ? "Retake" : "Capture receipt"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
