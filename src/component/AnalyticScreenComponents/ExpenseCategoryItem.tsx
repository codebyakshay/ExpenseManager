import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React, { ReactNode } from "react";
import ProgressBarForCategoryItem from "./ProgressBarForCategoryItem";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { hexToRgbaFromPercent } from "../../util/color";
import { CATEGORY_ICONS, CategoryIconName } from "../../constant/CATEGORYICONS";
import { truncate } from "../../util/string";
import { useAppStore } from "../../store/useAppStore";

interface ExpenseCategoryItemType {
  IconName: CategoryIconName; // ✅ NOT string
  categoryName: string;
  totalTransactionCount: number;
  totalAmount: number;
  IconColor: string;
  percentage: number;
}

export default function ExpenseCategoryItem({
  IconName,
  categoryName,
  totalTransactionCount,
  totalAmount,
  IconColor,
  percentage,
}: ExpenseCategoryItemType) {
  const isDark = useColorScheme() === "dark";
  const currencyData = useAppStore((state) => state.currencyData);
  const Icon = CATEGORY_ICONS[IconName];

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
              { backgroundColor: hexToRgbaFromPercent(IconColor, 15) },
            ]}
          >
            <Icon color={hexToRgbaFromPercent(IconColor, 100)} size={fs * 15} />
          </View>

          <View style={{ gap: 5 }}>
            {/* // CAtegory name // */}
            <Text
              style={[
                styles.categoryNameTextStyle,
                { color: getPrimaryTextColor(isDark) },
              ]}
            >
              {truncate(categoryName, 12)}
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

        <View style={{ alignItems: "flex-end", gap: 5 }}>
          {/* // total amount of the transation // */}
          <Text
            style={[
              styles.totalAmountTextStyle,
              { color: getPrimaryTextColor(isDark) },
            ]}
          >
            {currencyData?.currencySymb}
            {totalAmount || 0}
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
            {percentage}%
          </Text>
        </View>
      </View>

      <View
        style={{
          width: "100%",
        }}
      >
        <ProgressBarForCategoryItem
          percentage={percentage}
          progressColor={IconColor}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: hp * 0.005,
    paddingHorizontal: wp * 0.02,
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
