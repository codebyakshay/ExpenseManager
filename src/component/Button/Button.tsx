import {
  ActivityIndicator,
  Pressable,
  Text,
  useColorScheme,
} from "react-native";
import React from "react";
import { color } from "../../constant/COLOR";
import { styles } from "./styles";

interface ButtonProps {
  title: string;
  onPress?: () => void;
  isPrimary?: boolean;
  isDisabled?: boolean;
  isLoading?: boolean;
}

export default function Button({
  title,
  onPress,
  isPrimary = true,
  isDisabled = false,
  isLoading = false,
}: ButtonProps) {
  const isDark = useColorScheme() === "dark";

  function getButtonBackgrounColor(
    isDark: boolean,
    isPrimary: boolean,
    isDisabled: boolean,
    isLoading: boolean,
  ): string {
    if (isDisabled || isLoading) {
      return isDark ? color.dark.TertiaryText : color.light.TertiaryText;
    }

    if (isPrimary) {
      return isDark
        ? color.dark.PrimaryBlueAccent
        : color.light.PrimaryBlueAccent;
    }

    return "";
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
      disabled={isDisabled || isLoading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.btnContainer,
        {
          backgroundColor: getButtonBackgrounColor(
            isDark,
            isPrimary,
            isDisabled,
            isLoading,
          ),
          opacity: pressed ? 0.6 : 1,
        },
      ]}
    >
      {isLoading ? (
        <ActivityIndicator
          size={"small"}
          color={isDark ? color.dark.TextOnPrimary : color.light.TextOnPrimary}
        />
      ) : (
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
      )}
    </Pressable>
  );
}
