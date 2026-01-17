import { Text, TouchableOpacity, useColorScheme, View } from "react-native";
import React, { useCallback, useState } from "react";
import MainScreen from "../../../component/MainScreen/MainScreen";
import { ChevronLeft } from "lucide-react-native";
import { color } from "../../../constant/COLOR";
import { fs, hp } from "../../../constant/RESPONSIVE";
import { CurrencyData } from "../../../MockData/CurrencyData";
import { LanguageData } from "../../../MockData/LanguageData";
import { useNavigation } from "@react-navigation/native";
import { styles } from "./Step2_Preferences.styles";
import Button from "../../../component/Button/Button";
import CurrencyCard from "../../../component/CurrencyCard/CurrencyCard";
import LanguageSupportCard from "../../../component/LanguageSupportCard/LanguageSupportCard";
import CustomProfileSetupScreenHeader from "./CustomProfileSetupScreenHeader";
import { CurrencyDataType } from "../../../types/CurrencyDataType";
import { LanguageSupportType } from "../../../types/LanguageSupportType";
import { useAppStore } from "../../../store/useAppStore";

export default function Step2_Preferences() {
  const navigation = useNavigation<any>();
  const isDark = useColorScheme() === "dark";
  const setSelectedCurrencyStore = useAppStore(
    (state) => state.setCurrencyData,
  );
  const setSelectedLangaugeStore = useAppStore(
    (state) => state.setPreferredLanguage,
  );

  const isStep1Skiped = useAppStore((state) => state.isStep1Skipped);

  const [selectedCurrencyData, setSelectedCurrencyData] =
    useState<CurrencyDataType>({
      id: 2,
      currencyFull: "US. Dollar",
      currencyShort: "USD",
      currencySymb: "$",
    });

  const [selectedLangauge, setSelectedLangauge] = useState<LanguageSupportType>(
    {
      id: 1,
      countryFlag: require("../../../../assets/images/flags/united-states.png"),
      countryLanguage: "English US",
    },
  );

  const handleNavigation = useCallback(() => {
    if (!selectedCurrencyData || !selectedLangauge) {
      return;
    }

    setSelectedCurrencyStore(selectedCurrencyData);
    setSelectedLangaugeStore(selectedLangauge);
    navigation.navigate("ProfileSetupScreen_3");
  }, [
    navigation,
    selectedCurrencyData,
    selectedLangauge,
    setSelectedCurrencyStore,
    setSelectedLangaugeStore,
  ]);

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
                Step 2 of 3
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
              id={item.id}
              currencyFull={item.currencyFull}
              currencyShort={item.currencyShort}
              currencySymb={item.currencySymb}
              isActive={selectedCurrencyData?.id === item.id}
              onPress={() => setSelectedCurrencyData(item)}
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
                isActive={selectedLangauge?.id === item.id}
                onPress={() => setSelectedLangauge(item)}
              />
            );
          })}
        </View>

        <View
          style={[
            styles.btnContainer,
            {
              bottom: isStep1Skiped ? hp * 0.03 : hp * 0.09,
            },
          ]}
        >
          <Button isPrimary title="Continue" onPress={handleNavigation} />
        </View>
      </View>
    </MainScreen>
  );
}
