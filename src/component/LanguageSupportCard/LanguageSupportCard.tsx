import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import { LanguageSupportType } from "../../types/LanguageSupportType";
import { color } from "../../constant/COLOR";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { hexToRgbaFromPercent } from "../../util/color";

interface LanguageSupportCardType extends LanguageSupportType {
  isActive: boolean;
  onPress: () => void;
}

export default function LanguageSupportCard({
  id,
  countryFlag,
  countryLanguage,
  isActive,
  onPress,
}: LanguageSupportCardType) {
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
          },
        ]}
      >
        <Image source={countryFlag} style={styles.imageStyle} />
      </View>

      <View style={styles.countryLanguageTextContainer}>
        <Text
          style={[
            styles.countryLanguageTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          {countryLanguage}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  currencyCardContainer: {
    width: "48%",
    // flexDirection: "row",
    borderRadius: sp * 3,
    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.02,
    gap: 15,
    alignItems: "center",
    justifyContent: "center",

    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  symbolCircle: {
    height: hp * 0.09,
    width: hp * 0.09,
    borderRadius: 99,
    borderWidth: 0.6,
    borderColor: "white",
    justifyContent: "center",
    alignItems: "center",
  },

  imageStyle: {
    height: hp * 0.087,
    width: hp * 0.087,
    borderRadius: 99,
    borderWidth: 0.6,
    borderColor: "white",
  },

  countryLanguageTextContainer: {},
  countryLanguageTextStyle: {
    fontSize: fs * 16,
    fontWeight: "600",
  },
});
