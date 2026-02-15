import { ScrollView, StyleSheet, useColorScheme, View } from "react-native";
import { useState } from "react";
import { hp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { MonthNumber } from "../../types/MonthNumberType";
import { useCategoryAnalytics } from "../../hook/useCategoryAnalytics";

import MainScreen from "../../component/MainScreen/MainScreen";
import MonthSelector from "../../component/AnalyticScreenComponents/MonthSelector";
import SpendingTrendGraph from "../../component/AnalyticScreenComponents/SpendingTrendGraph";
import BreakdownSectionChart from "../../component/AnalyticScreenComponents/BreakdownSectionChart";
import { useMonthlyTransactions } from "../../hook/useMonthlyTransactions";

export type TimeRange = "daily" | "weekly";

export default function AnalyticScreen() {
  const isDark = useColorScheme() === "dark";
  const [selectedMonth, setSelectedMonth] = useState<MonthNumber>(
    (new Date().getMonth() + 1) as MonthNumber,
  );
  const [selectedTimeRange, setSelectedTimeRange] =
    useState<TimeRange>("weekly");

  const { data: dataForLineGraph, loading: isLoadingLineGraph } =
    useMonthlyTransactions(selectedMonth);
  const { chartData, topCategories } = useCategoryAnalytics(selectedMonth);

  return (
    <MainScreen>
      <View>
        <MonthSelector
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
        />
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ gap: 15, paddingVertical: wp * 0.04 }}
        showsVerticalScrollIndicator={false}
      >
        <View
          style={[
            styles.divider,
            { borderColor: isDark ? color.dark.Divider : color.light.Divider },
          ]}
        />
        <SpendingTrendGraph
          key="spending-trend-graph"
          selectedTimeRange={selectedTimeRange}
          setSelectedTimeRange={setSelectedTimeRange}
          data={dataForLineGraph}
          loading={isLoadingLineGraph}
        />

        <BreakdownSectionChart
          key="breakdown-chart"
          chartData={chartData}
          topCategories={topCategories}
        />
      </ScrollView>
    </MainScreen>
  );
}

const styles = StyleSheet.create({
  divider: {
    height: 1,
    borderWidth: 0.5,
    marginVertical: hp * 0.005,
  },
});
