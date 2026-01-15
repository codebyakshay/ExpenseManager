import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import { CurrencyDataType } from "../../types/CurrencyDataType";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

export default function CurrencyCard({
  currencyFull,
  currencyShort,
  currencySymb,
  id,
}: CurrencyDataType) {
  const isDark = useColorScheme() === "dark";

  return (
    <TouchableOpacity
      style={[
        styles.currencyCardContainer,
        {
          backgroundColor: isDark
            ? color.dark.SecondaryBackground
            : color.light.SecondaryBackground,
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
    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.02,
    gap: 8,
    alignItems: "center",
    justifyContent: "flex-start",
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
