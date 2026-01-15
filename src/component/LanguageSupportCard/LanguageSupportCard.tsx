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

export default function LanguageSupportCard({
  id,
  countryFlag,
  countryLanguage,
}: LanguageSupportType) {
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
