import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { DatabaseZap } from "lucide-react-native";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import MultiSegmentProgressBar from "../ProgressBar/MultiSegmentProgressBar";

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
}

export default function StorageInfoCard({
  totalStorage,
  remainingStorage,
  storageData,
}: StorageInfoCardProps) {
  const isDark = useColorScheme() == "dark";

  // Directly use the percentage from the hook. No more math in the UI.
  const progressSegments = storageData?.map((item) => ({
    id: item.id,
    color: item.color,
    weight: item.percentage,
  }));

  return (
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
  );
}

const styles = StyleSheet.create({
  cardContaine: {
    width: "100%",
    paddingHorizontal: wp * 0.005,
  },

  storageIconContainer: {
    borderRadius: sp * 3,
    padding: sp * 3,
  },

  storageAboutSection: {
    flexDirection: "row",
  },
  storageTitle: {},
  storageCalculationSection: {},
  manageBtnContainer: {
    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.03,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },

  indicatorContainer: {
    marginTop: hp * 0.02,
    gap: hp * 0.01,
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
