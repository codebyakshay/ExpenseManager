import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { ReactNode } from "react";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

import { SettingSectionColorType } from "./SettingSection";

interface SettingIconType {
  leftIcon: ReactNode;
  label: string;
  rightComponent: ReactNode;
  labelColor?: string;
  type?: SettingSectionColorType;
  onPress?: () => void;
  isDisabled?: boolean;
}

export default function SettingItem({
  label,
  leftIcon,
  rightComponent,
  labelColor,
  type = "default",
  onPress = () => {},
  isDisabled = false,
}: SettingIconType) {
  const isDark = useColorScheme() == "dark";

  const getLabelColor = () => {
    if (labelColor) return labelColor;

    switch (type) {
      case "success":
        return isDark ? color.dark.SuccessSynced : color.light.SuccessSynced;
      case "warning":
        return isDark ? color.dark.Warning : color.light.Warning;
      case "error":
        return isDark ? color.dark.Error : color.light.Error;
      default:
        return isDark ? color.dark.IconPrimary : color.light.IconPrimary;
    }
  };

  const internalLabelColor = getLabelColor();

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={1} disabled={isDisabled}>
      <View style={styles.settingItem}>
        <View style={styles.leftSection}>
          <View style={[styles.leftIconContainer]}>{leftIcon}</View>
          <View style={styles.labelContainer}>
            <Text
              style={[
                styles.labelTextStyle,
                {
                  color: internalLabelColor,
                },
              ]}
            >
              {label}
            </Text>
          </View>
        </View>

        <View style={styles.rightComponentContainer}>{rightComponent}</View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  settingItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: hp * 0.005,
  },

  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  leftIconContainer: {},
  labelContainer: {},
  labelTextStyle: {
    fontSize: fs * 18,
    fontWeight: "500",
  },
  rightComponentContainer: {},
});
