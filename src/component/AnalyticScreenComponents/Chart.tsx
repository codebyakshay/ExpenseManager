import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React from "react";
import { PieChart } from "react-native-gifted-charts";
import { fs, hp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

export default function Chart() {
  const isDark = useColorScheme() === "dark";

  const pieData = [
    { value: 54, color: "#177AD5", text: "54%" },
    { value: 40, color: "#79D2DE", text: "30%" },
    { value: 20, color: "#ED6665", text: "26%" },
  ];

  return (
    <>
      <View style={styles.donutChartContainer}>
        <View style={styles.textBwDonutsContainer}>
          <Text style={[styles.textBwDonutsTextStyle, { fontWeight: "300" }]}>
            Top
          </Text>
          <Text style={styles.textBwDonutsTextStyle}>Groceries</Text>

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
            40%
          </Text>
        </View>

        <PieChart
          // isThreeD
          donut
          innerRadius={60}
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
