import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React, { ReactNode } from "react";
import ProgressBarForCategoryItem from "./ProgressBarForCategoryItem";
import { fs, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { hexToRgbaFromPercent } from "../../util/color";

interface ExpenseCategoryItemType {
  Icon: ReactNode;
  categoryName: string;
  totalTransactionCount: number;
  totalAmount: number;
  IconColor: string;
}

export default function ExpenseCategoryItem({
  Icon,
  categoryName,
  totalTransactionCount,
  totalAmount,
  IconColor,
}: ExpenseCategoryItemType) {
  const isDark = useColorScheme() === "dark";

  const getPrimaryTextColor = (isDark: boolean): string => {
    return isDark ? color.dark.PrimaryText : color.light.PrimaryText;
  };

  return (
    <>
      <View style={styles.itemContainer}>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          {/* // ICON // */}
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: hexToRgbaFromPercent(IconColor, 20) },
            ]}
          >
            {Icon}
          </View>

          <View>
            {/* // CAtegory name // */}
            <Text
              style={[
                styles.categoryNameTextStyle,
                { color: getPrimaryTextColor(isDark) },
              ]}
            >
              {categoryName || "categoryName"}
            </Text>
            {/* // total of transactions for that same category // */}

            <Text
              style={[
                styles.totalTransactionCountTextStyle,
                {
                  color: isDark
                    ? color.dark.SecondaryText
                    : color.dark.SecondaryText,
                },
              ]}
            >
              {totalTransactionCount || 0} transactions
            </Text>
          </View>
        </View>

        <View style={{ alignItems: "flex-end" }}>
          {/* // total amount of the transation // */}
          <Text
            style={[
              styles.totalAmountTextStyle,
              { color: getPrimaryTextColor(isDark) },
            ]}
          >
            ${totalAmount || 0}
          </Text>

          {/* // percentage of the traction from the total trancation from that month // */}
          <Text
            style={[
              styles.percentageTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryBlueAccent
                  : color.light.PrimaryBlueAccent,
              },
            ]}
          >
            80%
          </Text>
        </View>
      </View>

      <View
        style={{
          width: "100%",
        }}
      >
        <ProgressBarForCategoryItem />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  iconContainer: {
    justifyContent: "center",
    alignItems: "center",

    width: wp * 0.08,
    height: wp * 0.08,
    borderRadius: 99,
  },

  categoryNameTextStyle: {
    fontWeight: "600",
    fontSize: fs * 16,
  },

  totalTransactionCountTextStyle: {
    fontWeight: "300",
    fontSize: fs * 12,
  },

  totalAmountTextStyle: {
    fontWeight: "600",
    fontSize: fs * 16,
  },
  percentageTextStyle: {
    fontWeight: "500",
    fontSize: fs * 12,
  },
});
