import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { LineChart } from "react-native-gifted-charts";
import { DAILY_OCTOBER_DATA } from "../../MockData/GraphData";
import { color } from "../../constant/COLOR";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import { TimeRange } from "../../screen/AnalyticScreen/AnalyticScreen";
import { useEffect, useMemo } from "react";

interface TrendLineGraphType {
  selectedTimeRange: TimeRange;
}

export default function TrendLineGraph({
  selectedTimeRange,
}: TrendLineGraphType) {
  const isDark = useColorScheme() === "dark";

  // Map your data to the format required by the library
  const formattedData = DAILY_OCTOBER_DATA.map((item) => ({
    value: item.total,
    label: item.day.toString(), // Optional: if you want dates on X-axis
  }));

  const getWeeklyData = (dailyData: any[]) => {
    const weeklyData: any[] = [];
    let currentWeekTotal = 0;
    let weekCounter = 1;

    dailyData.forEach((item, index) => {
      currentWeekTotal += item.total;

      // Every 7 days OR if it's the last day of the month
      if ((index + 1) % 7 === 0 || index === dailyData.length - 1) {
        weeklyData.push({
          value: currentWeekTotal,
          label: `Week ${weekCounter}`, // X-axis label: W1, W2, etc.
        });
        currentWeekTotal = 0; // Reset for next week
        weekCounter++;
      }
    });

    return weeklyData;
  };

  // Use it like this:
  const formattedWeeklyData = getWeeklyData(DAILY_OCTOBER_DATA);

  const graphData = useMemo(() => {
    return selectedTimeRange === "daily" ? formattedData : formattedWeeklyData;
  }, [selectedTimeRange, formattedData, formattedWeeklyData]);

  return (
    <View style={styles.graphContainer}>
      <LineChart
        data={graphData}
        curved
        height={300}
        width={wp * 0.72}
        thickness={1.5}
        dataPointsRadius={3}
        spacing={selectedTimeRange === "daily" ? 80 : 70}
        initialSpacing={selectedTimeRange === "daily" ? 5 : 17}
        noOfSections={5}
        hideRules={true}
        showVerticalLines={true}
        verticalLinesColor={isDark ? color.dark.Divider : color.light.Divider}
        verticalLinesThickness={1}
        verticalLinesStrokeDashArray={[10, 5]} // Makes vertical lines dashed to match your style
        //

        // area fill
        areaChart
        startFillColor={
          isDark ? color.dark.PrimaryBlueSoft : color.light.PrimaryBlueAccent
        }
        endFillColor={
          isDark ? color.dark.PrimaryBlueSoft : color.light.PrimaryBlueAccent
        }
        startOpacity={0.25}
        endOpacity={0.05}
        color={
          isDark ? color.dark.PrimaryBlueSoft : color.light.PrimaryBlueSoft
        }
        dataPointsColor={
          isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue
        }
        rulesType="dashed"
        rulesColor={isDark ? color.dark.BorderSubtle : color.light.BorderSubtle}
        yAxisLabelPrefix="$"
        //

        // label styles
        xAxisLabelTextStyle={{
          color: isDark ? color.dark.SecondaryText : color.light.SecondaryText,
          fontSize: fs * 11,
          fontWeight: "700",
        }}
        yAxisTextStyle={{
          color: isDark ? color.dark.SecondaryText : color.light.SecondaryText,
          fontSize: fs * 11,
          fontWeight: "700",
        }}
        rulesThickness={2}
        scrollAnimation={true}
        pointerConfig={{
          activatePointersOnLongPress: true,
          activatePointersDelay: 120, // Wait 200ms before showing the tooltip/pointer
          // pointerLabelComponent: (items: any) => (
          //   <View
          //     style={{
          //       backgroundColor: "white",
          //       padding: 5,
          //       borderRadius: 5,
          //       width: 100,
          //     }}
          //   >
          //     <Text>{items[0].value}</Text>
          //   </View>
          // ),
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  graphContainer: {
    marginVertical: hp * 0.02,
  },
});
