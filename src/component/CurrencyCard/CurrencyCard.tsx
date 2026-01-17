import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import { CurrencyDataType } from "../../types/CurrencyDataType";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { hexToRgbaFromPercent } from "../../util/color";

interface CurrencyCardType extends CurrencyDataType {
  isActive: boolean;
  onPress: () => void;
}

export default function CurrencyCard({
  isActive,
  onPress,
  currencySymb,
  currencyShort,
  currencyFull,
  id,
}: CurrencyCardType) {
  const isDark = useColorScheme() === "dark";

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.currencyCardContainer,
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
            ? color.dark.PrimaryBackground
            : color.light.PrimaryBackground,

          borderWidth: isActive ? 1 : 1,
        },
      ]}
    >
      <View
        style={[
          styles.symbolCircle,
          {
            backgroundColor: isDark
              ? color.dark.TertiaryBackground
              : color.light.TertiaryBackground,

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
            styles.currSymText,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          {currencySymb}
        </Text>
      </View>

      <View style={styles.currNameContainer}>
        <Text
          style={[
            styles.currShort,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          {currencyShort}
        </Text>
        <Text
          style={[
            styles.currFull,
            {
              color: isDark
                ? color.dark.TertiaryText
                : color.light.TertiaryText,
            },
          ]}
        >
          {currencyFull}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  currencyCardContainer: {
    width: "48%",
    flexDirection: "row",
    borderRadius: sp * 3,

    borderWidth: 1,

    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.02,
    gap: 8,
    alignItems: "center",
    justifyContent: "flex-start",

    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  symbolCircle: {
    height: hp * 0.06,
    width: hp * 0.06,
    borderRadius: 99,
    borderWidth: 0.6,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },

  currSymText: {
    fontSize: fs * 20,
    fontWeight: "500",
  },

  currNameContainer: {
    gap: 5,
  },
  currShort: {
    fontWeight: "800",
  },
  currFull: {
    fontWeight: "500",
  },
});
