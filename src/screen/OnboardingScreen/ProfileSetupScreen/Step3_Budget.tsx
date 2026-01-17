import {
  Keyboard,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  useColorScheme,
  View,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { ChevronLeft, Target } from "lucide-react-native";
import { color } from "../../../constant/COLOR";
import { fs, wp } from "../../../constant/RESPONSIVE";
import { QuickSelectBudgetData } from "../../../MockData/QuickSelectBudgetData";
import { QuickSelectBudgetDataType } from "../../../types/QuickSelectBudgetDataType";
import { styles } from "./Step3_Budget.styles";
import { useAppStore } from "../../../store/useAppStore";

import MainScreen from "../../../component/MainScreen/MainScreen";
import Button from "../../../component/Button/Button";
import QuickSelectBudgetChip from "../../../component/QuickSelectBudgetChip/QuickSelectBudgetChip";
import CustomProfileSetupScreenHeader from "./CustomProfileSetupScreenHeader";

export default function Step3_Budget() {
  const navigation = useNavigation<any>();
  const isDark = useColorScheme() === "dark";

  const setSelectedBudgetStore = useAppStore(
    (state) => state.setSelectedBudget,
  );

  const selectedCurrencySymbol = useAppStore(
    (state) => state.currencyData?.currencySymb,
  );
  const setIsStep3Skipped = useAppStore((state) => state.setIsStep3Skipped);

  const [quickSelectedValue, setQuickSelectedValue] =
    useState<QuickSelectBudgetDataType | null>({
      id: 1,
      currencySym: "",
      budgerValue: 500,
    });

  const [budget, setBudget] = useState<string | undefined>();

  const handleNavigation = useCallback(
    (isSkip: boolean = false) => {
      if (!isSkip) {
        setIsStep3Skipped(false);
        if (!budget) return;
        setSelectedBudgetStore(Number(budget));
        return navigation.navigate("ProfileSetupScreen_4");
      } else {
        setIsStep3Skipped(true);
        return navigation.navigate("ProfileSetupScreen_4");
      }
    },
    [navigation, budget, setSelectedBudgetStore],
  );

  function getLabelTextColor(isDark: boolean): string {
    if (isDark) {
      return color.dark.PrimaryBlueAccent;
    }

    return color.light.PrimaryBlueAccent;
  }

  useEffect(() => {
    setBudget(quickSelectedValue?.budgerValue?.toString());
  }, [navigation, quickSelectedValue]);

  return (
    <MainScreen>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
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
                  Step 3 of 3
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
              Set your{"\n"}
              <Text
                style={{
                  color: isDark
                    ? color.dark.PrimaryBlueAccent
                    : color.light.PrimaryBlueAccent,
                }}
              >
                monthly limit
              </Text>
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
              Setting a limit helps you stay on track{"\n"}and save more
              efficiently
            </Text>
          </View>

          <View style={styles.fieldBoxContainer}>
            <View
              style={[
                styles.fieldContainer,
                {
                  backgroundColor: isDark
                    ? color.dark.TertiaryBackground
                    : color.light.TertiaryBackground,
                },
              ]}
            >
              <View style={styles.labelContainer}>
                <Text
                  style={[
                    styles.labelTextStyle,
                    { color: getLabelTextColor(isDark) },
                  ]}
                >
                  Monthly budget
                </Text>
              </View>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  paddingHorizontal: wp * 0.06,
                  gap: 5,
                }}
              >
                <Text
                  style={[
                    styles.currencySymTextStyle,
                    {
                      color: isDark
                        ? color.dark.PrimaryText
                        : color.light.PrimaryText,
                    },
                  ]}
                >
                  {selectedCurrencySymbol}
                </Text>
                <TextInput
                  value={budget?.toString()}
                  onChangeText={(t) => setBudget(t)}
                  keyboardType="numeric"
                  style={[
                    styles.inputFieldStyle,
                    {
                      backgroundColor: isDark
                        ? color.dark.SecondaryBackground
                        : color.light.SecondaryBackground,

                      color: isDark
                        ? color.dark.PrimaryText
                        : color.light.PrimaryText,
                    },
                  ]}
                  placeholder="0"
                />
              </View>

              <View style={styles.labelContainer}>
                <Text
                  style={[
                    styles.labelTextStyle,
                    { color: getLabelTextColor(isDark) },
                  ]}
                >
                  Quick select
                </Text>
              </View>

              <View style={styles.quickSelectChipContainer}>
                {QuickSelectBudgetData.map((item) => {
                  return (
                    <QuickSelectBudgetChip
                      key={item.id}
                      id={item.id}
                      budgerValue={item.budgerValue}
                      currencySym={selectedCurrencySymbol || ""}
                      onPress={() => setQuickSelectedValue(item)}
                      isActive={
                        quickSelectedValue?.budgerValue === item.budgerValue
                      }
                    />
                  );
                })}
              </View>
            </View>
          </View>

          <View style={[styles.proTipSection]}>
            <View
              style={[
                styles.proTipContainer,
                {
                  backgroundColor: isDark
                    ? color.dark.SecondaryBackground
                    : color.light.SecondaryBackground,

                  shadowColor: isDark
                    ? color.dark.PrimaryBlue
                    : color.light.PrimaryBlue,
                },
              ]}
            >
              <Target
                size={fs * 24}
                color={isDark ? color.dark.Warning : color.light.Warning}
              />
              <Text
                style={[
                  styles.protipTextStyle,
                  { color: isDark ? color.dark.Warning : color.light.Warning },
                ]}
              >
                User with a set budget,{"\n"}can save 20% more on average
              </Text>
            </View>
          </View>

          <View style={styles.btnContainer}>
            <Button
              isPrimary
              title="Continue"
              onPress={() => handleNavigation(false)}
            />
            <Button
              isPrimary={false}
              title="i'll do it later"
              onPress={() => handleNavigation(true)}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </MainScreen>
  );
}
