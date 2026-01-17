import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import { QuickSelectBudgetDataType } from "../../types/QuickSelectBudgetDataType";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { hexToRgbaFromPercent } from "../../util/color";

interface QuickSelectBudgetChipType extends QuickSelectBudgetDataType {
  onPress: () => void;
  isActive: boolean;
}

export default function QuickSelectBudgetChip({
  id,
  budgerValue,
  currencySym,
  onPress,
  isActive,
}: QuickSelectBudgetChipType) {
  const isDark = useColorScheme() === "dark";

  const chipTextColor = (isDark: boolean, isActive: boolean) => {
    if (isActive)
      return isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue;

    return isDark ? color.dark.SecondaryText : color.light.SecondaryText;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.quickSelectBudgetChipContainer,
        {
          backgroundColor: isDark
            ? color.dark.SecondaryBackground
            : color.light.SecondaryBackground,

          shadowColor: isActive
            ? isDark
              ? color.dark.PrimaryBlueAccent
              : color.light.PrimaryBlueAccent
            : undefined,

          borderColor: isActive
            ? hexToRgbaFromPercent(
                isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue,
                40,
              )
            : isDark
            ? color.dark.SecondaryBackground
            : color.light.SecondaryBackground,

          borderWidth: isActive ? 1 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.chipTextStyle,
          { color: chipTextColor(isDark, isActive) },
        ]}
      >
        {currencySym}
      </Text>
      <Text
        style={[
          styles.chipTextStyle,
          { color: chipTextColor(isDark, isActive) },
        ]}
      >
        {budgerValue}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  quickSelectBudgetChipContainer: {
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderRadius: sp * 3,
    // width: wp * 0.1,
    paddingHorizontal: wp * 0.03,
    paddingVertical: hp * 0.008,

    gap: 5,

    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  chipTextStyle: {
    fontSize: fs * 18,
    fontWeight: "500",
  },
});
