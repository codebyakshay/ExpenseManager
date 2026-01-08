import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { useMemo } from "react";
import { PieChart } from "react-native-gifted-charts";
import { fs, hp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { mapCategoryAnalyticsToPieData } from "../../util/chartMappers";

export default function Chart({ chartData }: any) {
  const isDark = useColorScheme() === "dark";
  const pieData = useMemo(
    () => mapCategoryAnalyticsToPieData(chartData),
    [chartData],
  );
  const topCategory = pieData[0];

  return (
    <>
      <View style={styles.donutChartContainer}>
        <View style={styles.textBwDonutsContainer}>
          <Text style={[styles.textBwDonutsTextStyle, { fontWeight: "300" }]}>
            Top
          </Text>
          <Text style={styles.textBwDonutsTextStyle}>{topCategory?.text}</Text>

          <Text
            style={[
              styles.textBwDonutsTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryBlue
                  : color.light.PrimaryBlue,
              },
            ]}
          >
            {topCategory?.value}%
          </Text>
        </View>

        <PieChart
          // isThreeD
          donut
          innerRadius={60}
          isAnimated
          // showText
          textColor="black"
          radius={120}
          textSize={10}
          showTextBackground
          textBackgroundRadius={12}
          data={pieData}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  donutChartContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginTop: hp * 0.05,
  },

  textBwDonutsContainer: {
    position: "absolute",

    zIndex: 1,
  },
  textBwDonutsTextStyle: {
    fontSize: fs * 13,
    fontWeight: "800",
    textAlign: "center",
  },
});
