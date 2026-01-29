import {
  Image,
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
import { ReceiptPreviewCardType } from "../../../types/receiptPreviewCardType";

import RNFS from "react-native-fs";
import { useAppStore } from "../../../store/useAppStore";

type TextExtractStatusType = "pending" | "complete";

export default function ReceiptPreviewCard({
  imageData,
  onImageSelected,
  textExtractStatus,
}: ReceiptPreviewCardType) {
  //
  const autoScan = useAppStore((state) => state.autoScan);
  const isDark = useColorScheme() === "dark";

  async function launchDocScanner() {
    try {
      const options: any = {
        quality: 0.7,
        maxNumDocuments: 1, // Only 1 receipt
        includeBase64: false,
      };

      const result = await launchScanner(options);

      if (result && result.images && result.images.length > 0) {
        // result.images[0] is likely a string URI itself (based on library),
        // OR it's an object with a uri property.
        // Let's handle both cases safely.
        const rawImage = result.images[0];
        const tempUri = typeof rawImage === "string" ? rawImage : rawImage.uri;

        if (!tempUri) {
          console.error("Failed to get image URI");
          return;
        }

        // 1. Prepare Persistent Path
        const fileName = `receipt_${Date.now()}.jpg`;
        const dirPath = `${RNFS.DocumentDirectoryPath}/receipts`;
        const permPath = `${dirPath}/${fileName}`;

        // 2. Ensure "receipts" Directory Exists
        await RNFS.mkdir(dirPath);

        // 3. Copy File to Persistent Storage
        await RNFS.copyFile(tempUri, permPath);

        // 4. Update State with Permanent Path
        onImageSelected({ uri: `file://${permPath}` });
      } else {
        console.warn("User cancelled or no image captured");
      }
    } catch (error) {
      console.error("Scanner Error:", error);
    }
  }

  function getStatusColor(
    isDark: boolean,
    status: TextExtractStatusType,
    type: "icon" | "text",
  ) {
    if (isDark) {
      return status === "complete"
        ? color.dark.SuccessSynced
        : color.dark.Warning;
    } else if (!autoScan) {
      return isDark ? color.dark.Error : color.light.Error;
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
                color={getStatusColor(isDark, textExtractStatus, "icon")}
              />
              <Text
                style={{
                  color: getStatusColor(isDark, textExtractStatus, "text"),

                  fontWeight: "600",
                }}
              >
                {!autoScan
                  ? "Auto Scan Off"
                  : textExtractStatus === "pending"
                  ? "Data Extracting"
                  : "Data Extracted"}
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
