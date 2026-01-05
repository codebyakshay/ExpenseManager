import { Pressable, StyleSheet, Text, useColorScheme } from "react-native";
import React from "react";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { font } from "../../constant/FONT";

interface ButtonProps {
  title: string;
  onPress?: () => void;
  isPrimary?: boolean;
}

export default function Button({
  title,
  onPress,
  isPrimary = true,
}: ButtonProps) {
  const isDark = useColorScheme() === "dark";

  function getButtonBackgrounColor(
    isDark: boolean,
    isPrimary: boolean,
  ): string {
    if (isPrimary) {
      return isDark
        ? color.dark.PrimaryBlueAccent
        : color.light.PrimaryBlueAccent;
    } else {
      return "";
    }
  }

  function fontColor(isDark: boolean, isPrimary: boolean) {
    if (isPrimary) {
      return isDark ? color.dark.TextOnPrimary : color.light.TextOnPrimary;
    } else {
      return isDark ? color.dark.TextOnPrimary : color.light.TertiaryText;
    }
  }

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btnContainer,
        {
          backgroundColor: getButtonBackgrounColor(isDark, isPrimary),
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.btnTextStyle,
          {
            color: fontColor(isDark, isPrimary),

            fontWeight: isPrimary ? "400" : "300",
          },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btnContainer: {
    height: hp * 0.058,
    // width: wp * 0.95,
    borderRadius: sp * 3,
    justifyContent: "center",
    alignItems: "center",
  },

  btnTextStyle: {
    fontSize: fs * 22,
    fontWeight: "100",
  },
});
