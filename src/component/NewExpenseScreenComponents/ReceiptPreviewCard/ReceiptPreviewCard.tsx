import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { Dispatch, SetStateAction, useState } from "react";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import { Aperture, Crop, Dot } from "lucide-react-native";
import {
  ImageObject,
  launchScanner,
} from "@dariyd/react-native-document-scanner";
import { styles } from "./styles";

type TextExtractStatus = "pending" | "complete";

interface ReceiptPreviewCardType {
  imageData: ImageObject | null;
  setImageData: Dispatch<SetStateAction<ImageObject | null>>;
}

export default function ReceiptPreviewCard({
  imageData,
  setImageData,
}: ReceiptPreviewCardType) {
  const isDark = useColorScheme() === "dark";

  async function launchDocScanner() {
    const result = await launchScanner({
      quality: 0.8,
      includeBase64: false,
      maxNumDocuments: 1,
    } as any);
    setImageData(result?.images?.[0] ?? null);
  }

  const textExtractStatus: TextExtractStatus = "complete";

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
                color={
                  isDark ? color.dark.PrimaryText : color.light.PrimaryText
                }
              />
            ) : (
              <Aperture
                size={sp * 6}
                color={
                  isDark ? color.dark.PrimaryText : color.light.PrimaryText
                }
              />
            )}

            <Text
              style={{
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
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
