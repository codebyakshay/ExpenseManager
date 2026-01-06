import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import { CalendarMinus2, ChevronLeft, ChevronRight } from "lucide-react-native";
import { fs, hp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { MonthNumber } from "../../types/MonthNumberType";
import { getMonthNameFromNumber } from "../../util/date";

type ActionTypeForMonthChange = "NEXT" | "PREVIOUS";

interface MonthSelectorType {
  selectedMonth: MonthNumber;
  setSelectedMonth: Dispatch<SetStateAction<MonthNumber>>;
}

export default function MonthSelector({
  selectedMonth,
  setSelectedMonth,
}: MonthSelectorType) {
  const isDark = useColorScheme() === "dark";

  function changeMonth(action: ActionTypeForMonthChange) {
    setSelectedMonth((prev) => {
      if (action === "NEXT" && prev < 12) {
        return (prev + 1) as MonthNumber;
      }
      if (action === "PREVIOUS" && prev > 1) {
        return (prev - 1) as MonthNumber;
      }

      return prev; // stay in bounds
    });
  }

  return (
    <View style={styles.monthSelectorContainer}>
      <TouchableOpacity
        hitSlop={{ bottom: 20, top: 20, left: 20, right: 20 }}
        onPress={() => changeMonth("PREVIOUS")}
      >
        <ChevronLeft
          color={isDark ? color.dark.IconSecondary : color.light.IconSecondary}
          strokeWidth={3}
        />
      </TouchableOpacity>

      <View
        style={[
          styles.monthContainer,
          {
            backgroundColor: isDark
              ? color.dark.CardSurface
              : color.light.CardSurface,
          },
        ]}
      >
        <CalendarMinus2
          color={isDark ? color.dark.IconPrimary : color.light.IconPrimary}
          size={fs * 14}
        />
        <Text
          style={[
            styles.selectedMonthTextStyle,
            {
              color: isDark ? color.dark.IconPrimary : color.light.IconPrimary,
            },
          ]}
        >
          {getMonthNameFromNumber(selectedMonth)}
        </Text>
      </View>

      <TouchableOpacity
        hitSlop={{ bottom: 20, top: 20, left: 20, right: 20 }}
        onPress={() => changeMonth("NEXT")}
      >
        <ChevronRight
          color={isDark ? color.dark.IconSecondary : color.light.IconSecondary}
          strokeWidth={3}
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  monthSelectorContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: hp * 0.01,
  },
  monthContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",

    borderRadius: 99,
    paddingVertical: hp * 0.005,
    paddingHorizontal: wp * 0.04,
    gap: 7,
  },
  selectedMonthTextStyle: {
    fontSize: fs * 14,
    fontWeight: "600",
    lineHeight: 28,
  },
});
