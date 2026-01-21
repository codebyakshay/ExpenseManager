import { StyleSheet, useColorScheme, View } from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import TrendHeader from "./TrendHeader";
import { TimeRange } from "../../screen/AnalyticScreen/AnalyticScreen";
import { hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import TrendLineGraph from "./TrendLineGraph";
import { TransactionWithCategory } from "../../types/transactionDataType";
import { useTrendData } from "../../hook/useTrendData";

interface SpendingTrendGraphType {
  selectedTimeRange: TimeRange;
  setSelectedTimeRange: Dispatch<SetStateAction<TimeRange>>;
  data: TransactionWithCategory[];
}
export default function SpendingTrendGraph({
  selectedTimeRange,
  setSelectedTimeRange,
  data,
}: SpendingTrendGraphType) {
  const isDark = useColorScheme() === "dark";

  const { graphData, totalAmount } = useTrendData(data, selectedTimeRange);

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
        totalAmount={totalAmount}
      />

      <TrendLineGraph
        selectedTimeRange={selectedTimeRange}
        graphData={graphData}
      />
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
