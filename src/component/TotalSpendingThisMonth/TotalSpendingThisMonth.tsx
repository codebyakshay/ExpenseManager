import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { color } from "../../constant/COLOR";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { TrendingDown, TrendingUp } from "lucide-react-native";
import { styles } from "./styles";
import { useAppStore } from "../../store/useAppStore";

interface TotalSpendingThisMonthType {
  monthName: string;
  amountThisMonth: number;
  previusMonthAmount: number;
}

export default function TotalSpendingThisMonth({
  monthName,
  amountThisMonth,
  previusMonthAmount,
}: TotalSpendingThisMonthType) {
  const isDark = useColorScheme() === "dark";

  const analytics = analyticBgAndTextColor(previusMonthAmount, amountThisMonth);

  function analyticBgAndTextColor(previous: number, current: number) {
    if (previous <= 0) {
      return null;
    }

    const percentageChange = ((current - previous) / previous) * 100;

    let analyticTextColor = "";
    let analyticChipBgColor = "";

    if (percentageChange > 0) {
      // Increased spending → red
      analyticTextColor = "#dc2626";
      analyticChipBgColor = "#fee2e2";
    } else if (percentageChange < 0) {
      // Decreased spending → green
      analyticTextColor = "#16a34a";
      analyticChipBgColor = "#dcfce7";
    }

    return {
      percentageChange: Number(percentageChange.toFixed(1)),
      analyticTextColor,
      analyticChipBgColor,
    };
  }

  const { currencyData } = useAppStore((state) => state);

  return (
    <View style={styles.totalSpendingContainer}>
      <View style={{ justifyContent: "center", alignItems: "center", gap: 5 }}>
        <Text
          style={[
            styles.monthNameTextStyle,
            {
              color: isDark
                ? color.dark.SecondaryText
                : color.light.SecondaryText,
            },
          ]}
        >
          {monthName} Spending
        </Text>
        <Text
          style={[
            styles.amountTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          {currencyData?.currencySymb} {amountThisMonth}
        </Text>
      </View>

      {analytics && amountThisMonth > 0 ? (
        <View
          style={[
            styles.analyticsChip,
            { backgroundColor: analytics.analyticChipBgColor },
          ]}
        >
          <View>
            {analytics.percentageChange >= 0 ? (
              <TrendingUp color={analytics.analyticTextColor} size={fs * 14} />
            ) : (
              <TrendingDown
                color={analytics.analyticTextColor}
                size={fs * 14}
              />
            )}
          </View>

          <Text
            style={[
              styles.analyticsChipTextStyle,
              {
                color: analytics.analyticTextColor,
              },
            ]}
          >
            {analytics.percentageChange > 0 ? " +" : " "}
            {analytics.percentageChange}% vs last month
          </Text>
        </View>
      ) : (
        <View style={[styles.analyticsChip]}></View>
      )}
    </View>
  );
}
