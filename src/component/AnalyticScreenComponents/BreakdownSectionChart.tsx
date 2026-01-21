import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

import ExpenseCategoryItemsList from "./ExpenseCategoryItemsList";
import Chart from "./Chart";

export default function BreakdownSectionChart({
  chartData,
  topCategories,
}: any) {
  const isDark = useColorScheme() === "dark";

  return (
    <View
      style={[
        styles.breakdownSectionContainer,
        {
          backgroundColor: isDark
            ? color.dark.TertiaryBackground
            : color.light.TertiaryBackground,
        },
      ]}
    >
      <View style={styles.labelAndViewAllBtnContainer}>
        <Text
          style={[
            styles.labelTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          Expenses by categories
        </Text>

        <TouchableOpacity
          hitSlop={{ bottom: 15, top: 15, left: 15, right: 15 }}
        >
          <Text
            style={[
              styles.viewAllTextStyle,
              {
                color: isDark
                  ? color.dark.SecondaryText
                  : color.light.SecondaryText,
              },
            ]}
          >
            {/* VIEW ALL */}
          </Text>
        </TouchableOpacity>
      </View>

      <Chart chartData={chartData} />

      <ExpenseCategoryItemsList topCategories={topCategories} />
    </View>
  );
}

const styles = StyleSheet.create({
  breakdownSectionContainer: {
    paddingHorizontal: wp * 0.022,
    paddingVertical: hp * 0.03,
    borderRadius: sp * 3,
    justifyContent: "center",
    // alignItems: "center",
  },

  labelAndViewAllBtnContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  labelTextStyle: {
    fontWeight: "600",
    fontSize: fs * 18,
  },

  viewAllTextStyle: {
    // textDecorationLine: "",
    textAlign: "right",
    fontSize: fs * 12,
    fontWeight: "600",
  },
});
