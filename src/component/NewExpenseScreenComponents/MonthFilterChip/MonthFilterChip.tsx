import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
} from "react-native";
import React from "react";
import { hp, wp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";

const CHIP_WIDTH = wp * 0.27;
const CHIP_HEIGHT = hp * 0.035;

interface MonthFilterChipType {
  monthName: string;
  value: number;
  isSelected: boolean;
  setSelectedMonth: React.Dispatch<React.SetStateAction<number>>;
}

const MonthFilterChip = React.memo(function MonthFilterChip({
  monthName,
  value,
  isSelected,
  setSelectedMonth,
}: MonthFilterChipType) {
  const isDark = useColorScheme() === "dark";

  return (
    <TouchableOpacity
      onPress={() => setSelectedMonth(value)}
      style={[
        styles.chipContainer,
        {
          backgroundColor: isSelected
            ? isDark
              ? color.dark.PrimaryBlue
              : color.light.PrimaryBlue
            : isDark
            ? color.dark.SecondaryBackground
            : color.light.SecondaryBackground,
        },
      ]}
    >
      <Text
        style={[
          styles.monthNameTextStyle,
          {
            color: isSelected
              ? "#fff"
              : isDark
              ? color.dark.PrimaryText
              : color.light.PrimaryText,
          },
        ]}
      >
        {monthName.toUpperCase()}
      </Text>
    </TouchableOpacity>
  );
});

export default MonthFilterChip;

const styles = StyleSheet.create({
  chipContainer: {
    height: CHIP_HEIGHT,
    width: CHIP_WIDTH,
    borderRadius: 999,
    justifyContent: "center",
    alignItems: "center",

    elevation: 5,
    shadowColor: "black",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  monthNameTextStyle: {
    fontWeight: "500",
  },
});
