import { StyleSheet, useColorScheme, View } from "react-native";
import { LineChart } from "react-native-gifted-charts";
import { color } from "../../constant/COLOR";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import { TimeRange } from "../../screen/AnalyticScreen/AnalyticScreen";
import { useAppStore } from "../../store/useAppStore";

interface TrendLineGraphType {
  selectedTimeRange: TimeRange;
  graphData: any[]; // Or define a more specific type if desired
}

export default function TrendLineGraph({
  selectedTimeRange,
  graphData,
}: TrendLineGraphType) {
  const isDark = useColorScheme() === "dark";
  const currencyData = useAppStore((state) => state.currencyData);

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
        yAxisLabelPrefix={currencyData?.currencySymb || "$"}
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
