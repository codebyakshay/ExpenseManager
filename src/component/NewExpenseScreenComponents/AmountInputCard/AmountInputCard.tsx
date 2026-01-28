import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  useColorScheme,
  View,
} from "react-native";
import React from "react";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import { WandSparkles } from "lucide-react-native";
import { useAppStore } from "../../../store/useAppStore";

interface AmountInputCardType extends TextInputProps {
  label: string;
  placeholder: string;
  amountSpent: string | null;
  setAmountSpent: React.Dispatch<React.SetStateAction<string | null>>;
}

export default function AmountInputCard({
  label,
  placeholder = "Amount Spent",
  amountSpent,
  setAmountSpent,
}: AmountInputCardType) {
  const isDark = useColorScheme() === "dark";
  const { currencyData } = useAppStore((state) => state);

  return (
    <View style={styles.amountInputCardContainer}>
      <View style={styles.inputLabelContainer}>
        <Text
          style={[
            styles.inputLabelTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          {label}
        </Text>
      </View>

      <View
        style={[
          styles.inputBox,
          {
            backgroundColor: isDark
              ? color.dark.TertiaryBackground
              : color.light.TertiaryBackground,
          },
        ]}
      >
        <Text
          style={[
            styles.currencyTextStyle,
            {
              color: isDark
                ? color.dark.SuccessSynced
                : color.light.SuccessSynced,
            },
          ]}
        >
          {currencyData ? currencyData.currencySymb : "$"}
        </Text>

        <TextInput
          placeholder={placeholder}
          placeholderTextColor={
            isDark ? color.dark.SuccessSynced : color.light.SuccessSynced
          }
          keyboardType="numeric"
          returnKeyType="default"
          value={amountSpent as string}
          onChangeText={(t) => setAmountSpent(t)}
          style={[
            styles.inputBoxFieldStyle,
            {
              color: isDark
                ? color.dark.SuccessSynced
                : color.light.SuccessSynced,
            },
          ]}
        />

        {/* <WandSparkles /> */}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  amountInputCardContainer: {
    // width: "100%",
    // width: "46%",
    flex: 1,
  },

  inputLabelContainer: {
    marginBottom: hp * 0.01,
  },
  inputLabelTextStyle: {
    fontWeight: "500",
    fontSize: fs * 16,
  },

  inputBox: {
    height: hp * 0.065,
    backgroundColor: "red",
    borderRadius: sp * 3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: wp * 0.03,
  },

  currencyTextStyle: {
    fontWeight: "500",
    fontSize: fs * 20,
  },

  inputBoxFieldStyle: {
    width: "90%",
    height: "80%",
    fontSize: fs * 18,
    borderRadius: sp * 3,
    paddingHorizontal: wp * 0.05,
    fontWeight: "600",
  },
});
