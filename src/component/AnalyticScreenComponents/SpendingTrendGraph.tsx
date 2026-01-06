import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import TrendHeader from "./TrendHeader";
import { TimeRange } from "../../screen/AnalyticScreen/AnalyticScreen";
import { CartesianChart, Line } from "victory-native";
import { Text as SvgText } from "react-native-svg";
import { hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import TrendLineGraph from "./TrendLineGraph";

interface SpendingTrendGraphType {
  selectedTimeRange: TimeRange;
  setSelectedTimeRange: Dispatch<SetStateAction<TimeRange>>;
}
export default function SpendingTrendGraph({
  selectedTimeRange,
  setSelectedTimeRange,
}: SpendingTrendGraphType) {
  const isDark = useColorScheme() === "dark";

  return (
    <View
      style={[
        styles.graphContainer,
        {
          backgroundColor: isDark
            ? color.dark.TertiaryBackground
            : color.light.TertiaryBackground,
        },
      ]}
    >
      <TrendHeader
        selectedTimeRange={selectedTimeRange}
        setSelectedTimeRange={setSelectedTimeRange}
      />

      <TrendLineGraph selectedTimeRange={selectedTimeRange} />
    </View>
  );
}

const styles = StyleSheet.create({
  graphContainer: {
    paddingHorizontal: wp * 0.022,
    paddingVertical: hp * 0.03,
    borderRadius: sp * 3,
  },
});
