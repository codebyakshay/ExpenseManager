import {
  StyleSheet,
  Text,
  ActivityIndicator,
  useColorScheme,
  View,
} from "react-native";
import { DatabaseZap } from "lucide-react-native";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import MultiSegmentProgressBar from "../ProgressBar/MultiSegmentProgressBar";
import { useCallback } from "react";
import { BlurView } from "@react-native-community/blur";

interface StorageData {
  id: number | string;
  name: string;
  color: string;
  valueMB: number;
  percentage: number;
}

interface StorageInfoCardProps {
  totalStorage: string;
  remainingStorage: string;
  storageData: StorageData[];
  decimalPlaces?: number;

  isOffline: boolean;
  error: string | null;
  isLoading: boolean;
}

export default function StorageInfoCard({
  totalStorage,
  remainingStorage,
  storageData,
  isOffline,
  error,
  isLoading,
}: StorageInfoCardProps) {
  const isDark = useColorScheme() == "dark";

  // Directly use the percentage from the hook. No more math in the UI.
  const progressSegments = storageData?.map((item) => ({
    id: item.id,
    color: item.color,
    weight: item.percentage,
  }));

  return (
    <>
      <View
        style={[
          styles.cardContaine,
          {
            backgroundColor: isDark
              ? color.dark.SecondaryBackground
              : color.light.SecondaryBackground,
          },
        ]}
      >
        {isOffline && (
          <>
            <BlurView
              blurAmount={0.8}
              blurRadius={50}
              blurType={isDark ? "dark" : "light"}
              style={{
                width: "100%",
                height: "100%",
                zIndex: 99,
                position: "absolute",
                borderRadius: sp * 3,
              }}
            />

            <Text
              style={{
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,

                fontWeight: "700",
                zIndex: 99,
                textAlign: "center",
                position: "absolute",
                alignSelf: "center",
              }}
            >
              You're Offline
            </Text>
          </>
        )}

        {isLoading && (
          <>
            <BlurView
              blurAmount={0.8}
              blurRadius={50}
              blurType={isDark ? "dark" : "light"}
              style={{
                width: "100%",
                height: "100%",
                zIndex: 99,
                position: "absolute",
                borderRadius: sp * 3,
              }}
            />
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                position: "absolute",
                alignSelf: "center",
                zIndex: 100,
                gap: 10,
              }}
            >
              <Text
                style={{
                  color: isDark
                    ? color.dark.PrimaryText
                    : color.light.PrimaryText,

                  fontWeight: "700",
                  zIndex: 99,
                  textAlign: "center",
                }}
              >
                Loading
              </Text>

              <ActivityIndicator size="small" />
            </View>
          </>
        )}

        {error && (
          <>
            <BlurView
              blurAmount={0.8}
              blurRadius={50}
              blurType={isDark ? "dark" : "light"}
              style={{
                width: "100%",
                height: "100%",
                zIndex: 99,
                position: "absolute",
                borderRadius: sp * 3,
              }}
            />
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                position: "absolute",
                alignSelf: "center",
                zIndex: 100,
                gap: 10,
              }}
            >
              <Text
                style={{
                  color: isDark
                    ? color.dark.PrimaryText
                    : color.light.PrimaryText,

                  fontWeight: "700",
                  zIndex: 99,
                  textAlign: "center",
                }}
              >
                Something went wrong
              </Text>
            </View>
          </>
        )}

        <View style={styles.indicatorContainer}>
          <MultiSegmentProgressBar segments={progressSegments} />

          {/* Legend Row */}
          <View style={styles.legendRow}>
            <View style={styles.legendItems}>
              {storageData?.map((item) => (
                <View key={item.id} style={styles.legendItem}>
                  <View
                    style={[styles.legendDot, { backgroundColor: item.color }]}
                  />
                  <Text
                    style={[
                      styles.legendText,
                      {
                        color: isDark
                          ? color.dark.SecondaryText
                          : color.light.SecondaryText,
                      },
                    ]}
                  >
                    {item.name}
                  </Text>
                </View>
              ))}
            </View>
            <Text
              style={[
                styles.freeSpaceText,
                {
                  color: isDark
                    ? color.dark.SecondaryText
                    : color.light.SecondaryText,
                },
              ]}
            >
              {remainingStorage} Free of {totalStorage}
            </Text>
          </View>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  cardContaine: {
    width: "100%",
    height: hp * 0.1,
    borderRadius: sp * 3,
    justifyContent: "center",
  },

  indicatorContainer: {
    // marginTop: hp * 0.01,
    gap: hp * 0.008,
    paddingHorizontal: wp * 0.03,
  },
  legendRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: hp * 0.02,
  },
  legendItems: {
    flexDirection: "row",
    gap: wp * 0.04,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: wp * 0.02,
  },
  legendDot: {
    width: wp * 0.025,
    height: wp * 0.025,
    borderRadius: wp * 0.015,
  },
  legendText: {
    fontSize: fs * 12,
  },
  freeSpaceText: {
    fontSize: fs * 12,
  },
});
