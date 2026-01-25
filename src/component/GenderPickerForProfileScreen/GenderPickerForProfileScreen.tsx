import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { useCallback } from "react";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { useAppStore } from "../../store/useAppStore";

const GENDER_OPTIONS = [
  { id: 1, label: "Male" },
  { id: 2, label: "Female" },
  { id: 3, label: "Other" },
];

export default function GenderPickerForProfileScreen() {
  const isDark = useColorScheme() === "dark";
  const { SelectedGender, setSelectedGender } = useAppStore((state) => state);

  const handlePress = useCallback(
    (genderId: number) => {
      setSelectedGender(genderId as any);
    },
    [setSelectedGender],
  );

  const getChipBgColor = (isActive: boolean) => {
    if (isActive)
      return isDark ? color.dark.PrimaryBlue : color.light.PrimaryBlue;
    return "transparent";
  };

  const getTextColor = (isActive: boolean) => {
    if (isActive) return "#FFFFFF";
    return isDark ? color.dark.SecondaryText : color.light.SecondaryText;
  };

  return (
    <View
      style={[
        styles.segmantBox,
        {
          backgroundColor: isDark
            ? color.dark.CardSurface
            : color.light.CardSurface,
        },
      ]}
    >
      <View style={styles.genderItemContainer}>
        {GENDER_OPTIONS.map((option) => {
          const isActive = SelectedGender === option.id;

          return (
            <TouchableOpacity
              key={option.id}
              activeOpacity={0.7}
              onPress={() => handlePress(option.id)}
              style={[
                styles.genderItem,
                { backgroundColor: getChipBgColor(isActive) },
              ]}
              hitSlop={{ top: 10, bottom: 10, right: 10, left: 10 }}
            >
              <Text
                style={[
                  styles.genderItemTextStyle,
                  { color: getTextColor(isActive) },
                ]}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  segmantBox: {
    borderRadius: sp * 2,
    padding: 4,
  },

  genderItemContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  genderItem: {
    paddingHorizontal: wp * 0.05,
    paddingVertical: hp * 0.005,
    borderRadius: sp * 2,
  },
  genderItemTextStyle: {
    fontSize: fs * 20,
    fontWeight: "600",
  },
});
