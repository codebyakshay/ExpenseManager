import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import { TrendingDown, TrendingUp } from "lucide-react-native";
import { color } from "../../constant/COLOR";
import { fs } from "../../constant/RESPONSIVE";
import TimeRangeSegmentedControl from "./TimeRangeSegmentedControl";
import { TimeRange } from "../../screen/AnalyticScreen/AnalyticScreen";
import { useAppStore } from "../../store/useAppStore";

interface TrendHeaderType {
  selectedTimeRange: TimeRange;
  setSelectedTimeRange: Dispatch<SetStateAction<TimeRange>>;
  totalAmount: number;
}

export default function TrendHeader({
  selectedTimeRange,
  setSelectedTimeRange,
  totalAmount,
}: TrendHeaderType) {
  const isDark = useColorScheme() === "dark";

  const { currencyData } = useAppStore((state) => state);

  const lessThanLastMonth = true;

  const getColorForTrendText = (
    isDark: boolean,
    lessThanLastMonth: boolean,
  ): string => {
    if (lessThanLastMonth)
      return isDark ? color.dark.SuccessSynced : color.dark.SuccessSynced;
    else return isDark ? color.dark.Error : color.dark.Error;
  };

  return (
    <View style={styles.statsTextContainer}>
      <View style={styles.spendingContainer}>
        <Text
          style={[
            styles.labelTextStyle,
            {
              color: isDark
                ? color.dark.SecondaryText
                : color.light.SecondaryText,
            },
          ]}
        >
          SPENDING TREND
        </Text>
        <Text
          style={[
            styles.amountTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          {currencyData?.currencySymb}
          {totalAmount.toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </Text>
      </View>

      <View style={styles.trendSection}>
        <View>
          <TimeRangeSegmentedControl
            selectedTimeRange={selectedTimeRange}
            setSelectedTimeRange={setSelectedTimeRange}
          />
        </View>

        <View style={styles.trendContainer}>
          {false ? (
            <TrendingUp
              size={fs * 14}
              color={getColorForTrendText(isDark, lessThanLastMonth)}
            />
          ) : (
            <TrendingDown
              size={fs * 14}
              color={getColorForTrendText(isDark, lessThanLastMonth)}
            />
          )}

          <Text
            style={[
              styles.trendTextStyle,
              {
                color: getColorForTrendText(isDark, lessThanLastMonth),
              },
            ]}
          >
            -12 % vs last month
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  statsTextContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  spendingContainer: {
    alignItems: "flex-start",
    gap: 5,
  },

  labelTextStyle: {
    fontWeight: "500",
    fontSize: fs * 12,
  },

  amountTextStyle: {
    fontWeight: "800",
    fontSize: fs * 20,
  },

  trendSection: {
    alignItems: "flex-end",
    gap: 10,
  },

  trendContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  trendTextStyle: {
    fontWeight: "700",
    fontSize: fs * 12,
  },
});
