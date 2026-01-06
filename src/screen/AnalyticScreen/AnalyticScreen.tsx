import {
  ScrollView,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import React, { useState } from "react";
import MainScreen from "../../component/MainScreen/MainScreen";
import MonthSelector from "../../component/AnalyticScreenComponents/MonthSelector";
import SpendingTrendGraph from "../../component/AnalyticScreenComponents/SpendingTrendGraph";
import { hp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import BreakdownSectionChart from "../../component/AnalyticScreenComponents/BreakdownSectionChart";
import { MonthNumber } from "../../types/MonthNumberType";
import { getMonthNameFromNumber } from "../../util/date";

export type TimeRange = "daily" | "weekly";

export default function AnalyticScreen() {
  const isDark = useColorScheme() === "dark";

  const [selectedMonth, setSelectedMonth] = useState<MonthNumber>(1);
  const [selectedTimeRange, setSelectedTimeRange] =
    useState<TimeRange>("weekly");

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
          selectedTimeRange={selectedTimeRange}
          setSelectedTimeRange={setSelectedTimeRange}
        />

        <BreakdownSectionChart />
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
