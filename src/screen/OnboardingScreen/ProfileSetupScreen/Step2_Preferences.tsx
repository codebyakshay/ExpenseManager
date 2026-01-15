import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { useCallback } from "react";
import MainScreen from "../../../component/MainScreen/MainScreen";
import CustomProfileSetupScreenHeader from "./CustomProfileSetupScreenHeader";
import { ChevronLeft } from "lucide-react-native";
import { color } from "../../../constant/COLOR";
import { fs, hp, wp } from "../../../constant/RESPONSIVE";
import { CurrencyData } from "../../../MockData/CurrencyData";
import CurrencyCard from "../../../component/CurrencyCard/CurrencyCard";
import { LanguageData } from "../../../MockData/LanguageData";
import LanguageSupportCard from "../../../component/LanguageSupportCard/LanguageSupportCard";
import { useNavigation } from "@react-navigation/native";
import Button from "../../../component/Button/Button";

export default function Step2_Preferences() {
  const navigation = useNavigation<any>();

  const isDark = useColorScheme() === "dark";

  const handleNavigation = useCallback(() => {
    navigation.navigate("ProfileSetupScreen_3");
  }, [navigation]);

  function getLabelTextColor(isDark: boolean): string {
    if (isDark) {
      return color.dark.SecondaryText;
    }

    return color.light.SecondaryText;
  }

  return (
    <MainScreen>
      <View style={{ width: "100%", flex: 1 }}>
        <CustomProfileSetupScreenHeader
          leftIcon={
            <TouchableOpacity
              hitSlop={{ top: 20, left: 20, right: 20, bottom: 20 }}
              style={{
                zIndex: 1,
              }}
            >
              <ChevronLeft
                size={fs * 46}
                color={
                  isDark ? color.dark.PrimaryText : color.light.PrimaryText
                }
                strokeWidth={1}
              />
            </TouchableOpacity>
          }
          centerText={
            <View style={styles.headerTextContainer}>
              <Text
                style={[
                  styles.headerTextStyle,
                  {
                    color: isDark
                      ? color.dark.PrimaryBlueAccent
                      : color.light.PrimaryBlueAccent,
                  },
                ]}
              >
                Step 2 of 4
              </Text>
            </View>
          }
        />

        <View style={styles.titleContainer}>
          <Text
            style={[
              styles.titleTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
              },
            ]}
          >
            Preferences
          </Text>
        </View>

        <View style={styles.subTitleContainer}>
          <Text
            style={[
              styles.subTitleTextStyle,
              {
                color: isDark
                  ? color.dark.TertiaryText
                  : color.light.TertiaryText,
              },
            ]}
          >
            Tailor your financial dashboard {"\n"}with your local details
          </Text>
        </View>

        <View style={styles.labelContainer}>
          <Text
            style={[
              styles.labelTextStyle,
              { color: getLabelTextColor(isDark) },
            ]}
          >
            Primary Currency
          </Text>

          <Text
            style={[
              styles.labelTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryBlue
                  : color.light.PrimaryBlue,
              },
            ]}
          >
            View All
          </Text>
        </View>

        <View style={styles.currencyContainer}>
          {CurrencyData.map((item) => (
            <CurrencyCard
              key={item.id}
              currencyFull={item.currencyFull}
              currencyShort={item.currencyShort}
              currencySymb={item.currencySymb}
              id={item.id}
            />
          ))}
        </View>

        <View style={styles.labelContainer}>
          <Text
            style={[
              styles.labelTextStyle,
              { color: getLabelTextColor(isDark) },
            ]}
          >
            Select Langauge
          </Text>

          <Text
            style={[
              styles.labelTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryBlue
                  : color.light.PrimaryBlue,
              },
            ]}
          >
            View All
          </Text>
        </View>

        <View style={styles.languageSupportContainer}>
          {LanguageData.map((item) => {
            return (
              <LanguageSupportCard
                key={item.id}
                id={item.id}
                countryFlag={item.countryFlag}
                countryLanguage={item.countryLanguage}
              />
            );
          })}
        </View>

        <View style={styles.btnContainer}>
          <Button isPrimary title="Continue" onPress={handleNavigation} />
        </View>
      </View>
    </MainScreen>
  );
}

const styles = StyleSheet.create({
  headerTextContainer: {},
  headerTextStyle: {
    fontWeight: "500",
  },

  titleContainer: {},
  titleTextStyle: {
    fontSize: fs * 50,
    fontWeight: "900",
  },

  subTitleContainer: {
    marginTop: wp * 0.03,
  },

  subTitleTextStyle: {
    fontSize: fs * 18,
    fontWeight: "400",
  },

  labelContainer: {
    marginVertical: wp * 0.035,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  labelTextStyle: {
    fontSize: fs * 14,
    fontWeight: "600",
    lineHeight: 30,
  },

  currencyContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
  },

  languageSupportContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
  },

  btnContainer: {
    position: "absolute",
    width: "100%",
    bottom: hp * 0.09,
  },
});
