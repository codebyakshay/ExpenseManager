import { Pressable, StyleSheet, Text, useColorScheme } from "react-native";
import React from "react";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { font } from "../../constant/FONT";

interface ButtonProps {
  title: string;
  onPress?: () => void;
}

export default function Button({ title, onPress }: ButtonProps) {
  const isDark = useColorScheme() === "dark";

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.btnContainer,
        {
          backgroundColor: isDark
            ? color.dark.PrimaryBlueAccent
            : color.light.PrimaryBlueAccent,

          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      <Text
        style={[
          styles.btnTextStyle,
          {
            color: isDark
              ? color.dark.TextOnPrimary
              : color.light.TextOnPrimary,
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
    fontWeight: "400",
  },
});
