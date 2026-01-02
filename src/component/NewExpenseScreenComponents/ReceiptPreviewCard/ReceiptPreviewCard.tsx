import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import { Aperture, Crop, Dot } from "lucide-react-native";

type TextExtractStatus = "pending" | "complete";

export default function ReceiptPreviewCard() {
  const isDark = useColorScheme() === "dark";

  const textExtractStatus: TextExtractStatus = "pending";

  const uri = "";
  // const uri =
  //   "https://media.istockphoto.com/id/814423752/photo/eye-of-model-with-colorful-art-make-up-close-up.jpg?s=612x612&w=0&k=20&c=l15OdMWjgCKycMMShP8UK94ELVlEGvt7GmB_esHWPYE=";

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
        {uri && (
          <Image
            style={styles.receiptImageStyle}
            source={{
              uri: uri,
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
          {uri && (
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
                {textExtractStatus == "pending" ? "Extracting" : "Extracted"}
              </Text>
            </View>
          )}

          <TouchableOpacity style={styles.takeReceiptBtnContainer}>
            {uri ? (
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
              {uri ? "Retake" : "Capture receipt"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  receiptPreviewCardContainer: {
    width: "100%",
    height: hp * 0.22,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: sp * 3,
    zIndex: -99,
    marginBottom: wp * 0.02,
  },

  receiptImageContaienr: {
    width: "100%",
    height: hp * 0.22,
    // backgroundColor: "#00000045",
    borderRadius: sp * 3,
    zIndex: -99,
  },

  receiptImageStyle: {
    borderRadius: sp * 3,
    width: "100%",
    height: "100%",
  },

  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#00000023",
    width: "100%",
    height: hp * 0.22,
    zIndex: 99,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    borderRadius: sp * 3,

    padding: hp * 0.01,
  },

  takeReceiptBtnContainer: {
    paddingHorizontal: wp * 0.03,
    paddingVertical: hp * 0.01,
    backgroundColor: "#00000060",
    flexDirection: "row",
    justifyContent: "space-evenly",
    alignItems: "center",
    borderRadius: 99,
    gap: 5,
  },
});
