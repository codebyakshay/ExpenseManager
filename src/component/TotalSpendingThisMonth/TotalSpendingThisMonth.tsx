import { StyleSheet, Text, useColorScheme, View } from "react-native";
import { color } from "../../constant/COLOR";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { ArrowUp, MoveDown, MoveUp } from "lucide-react-native";

interface TotalSpendingThisMonthType {
  monthName?: string;
  amountThisMonth?: number;
  previusMonthAmount?: number;
}

export default function TotalSpendingThisMonth({
  monthName = "October",
  amountThisMonth = 1800,
  previusMonthAmount = 2000,
}: TotalSpendingThisMonthType) {
  const isDark = useColorScheme() === "dark";

  const { spendingInPercentage, analyticTextColor, analyticChipBgColor } =
    analyticBgAndTextColor(previusMonthAmount, amountThisMonth);

  function analyticBgAndTextColor(previous: number, current: number) {
    let analyticTextColor = "";
    let analyticChipBgColor = "";
    let spendingInPercentage = 0;

    if (previous === 0) {
      return {
        spendingInPercentage: 0,
        analyticTextColor: "",
        analyticChipBgColor: "",
      };
    }

    spendingInPercentage = ((current - previous) / previous) * 100;

    if (spendingInPercentage > 1.5) {
      analyticTextColor = "#dc2626"; // red
      analyticChipBgColor = "#fee2e2";
    } else if (spendingInPercentage < -1.5) {
      analyticTextColor = "#16a34a"; // green
      analyticChipBgColor = "#dcfce7";
    } else if (spendingInPercentage !== 0) {
      analyticTextColor = "#ca8a04"; // yellow
      analyticChipBgColor = "#fef9c3";
    }

    return {
      spendingInPercentage: Number(spendingInPercentage.toFixed(1)),
      analyticTextColor,
      analyticChipBgColor,
    };
  }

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
          ${amountThisMonth}
        </Text>
      </View>

      <View
        style={[styles.analyticsChip, { backgroundColor: analyticChipBgColor }]}
      >
        <View>
          {spendingInPercentage > 0 ? (
            <MoveUp color={analyticTextColor} size={fs * 14} />
          ) : spendingInPercentage < 0 ? (
            <MoveDown color={analyticTextColor} size={fs * 14} />
          ) : null}
        </View>
        <Text
          style={[
            styles.analyticsChipTextStyle,
            {
              color: analyticTextColor,
            },
          ]}
        >
          {spendingInPercentage}% vs last month
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  totalSpendingContainer: {
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginVertical: hp * 0.03,
  },

  monthNameTextStyle: {
    fontWeight: "400",
    fontSize: fs * 16,
  },

  amountTextStyle: {
    fontWeight: "700",
    fontSize: fs * 28,
  },

  analyticsChip: {
    flexDirection: "row",
    paddingHorizontal: wp * 0.02,
    paddingVertical: hp * 0.005,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },
  analyticsChipTextStyle: {
    fontWeight: "500",
    fontSize: fs * 11,
  },
});
