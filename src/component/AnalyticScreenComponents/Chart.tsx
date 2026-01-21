import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { useMemo } from "react";
import { PieChart } from "react-native-gifted-charts";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { mapCategoryAnalyticsToPieData } from "../../util/chartMappers";
import { truncate } from "../../util/string";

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
          <Text
            numberOfLines={1}
            ellipsizeMode="tail"
            style={styles.textBwDonutsTextStyle}
          >
            {truncate(topCategory?.text, 18)}
          </Text>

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
          innerRadius={70}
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
    maxWidth: wp * 0.25,
  },
  textBwDonutsTextStyle: {
    fontSize: fs * 13,
    fontWeight: "800",
    textAlign: "center",
  },
});
