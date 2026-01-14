import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import { fs, hp, sp, wp } from "../../../../constant/RESPONSIVE";
import { color } from "../../../../constant/COLOR";
import { CATEGORY_ICONS } from "../../../../constant/CATEGORYICONS";
import { hexToRgbaFromPercent } from "../../../../util/color";

interface CategoryChipType {
  id: number | undefined;
  categoryName: string;
  categoryIcon: keyof typeof CATEGORY_ICONS;
  categoryIconColor: string;

  selectedCategory: number | undefined;
  setSelectedCategory: Dispatch<SetStateAction<number | undefined>>;
}

export default function CategoryChip({
  id,
  categoryName,
  categoryIcon,
  categoryIconColor,
  selectedCategory,
  setSelectedCategory,
}: CategoryChipType) {
  const isDark = useColorScheme() === "dark";
  const Icon = CATEGORY_ICONS[categoryIcon];

  return (
    <TouchableOpacity
      style={[
        styles.chipContainer,
        {
          backgroundColor:
            selectedCategory === id
              ? isDark
                ? color.dark.PrimaryBlue
                : color.light.PrimaryBlue
              : isDark
              ? color.dark.SecondaryBackground
              : color.light.SecondaryBackground,
        },
      ]}
      onPress={() => setSelectedCategory(id)}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: hexToRgbaFromPercent(categoryIconColor, 10),

            borderWidth: 1,
            borderColor: hexToRgbaFromPercent(categoryIconColor, 30),
          },
        ]}
      >
        {Icon && (
          <Icon size={fs * 15} color={categoryIconColor} strokeWidth={3} />
        )}
      </View>

      <Text
        style={[
          styles.categoryNameTextStyle,
          {
            color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
          },
        ]}
      >
        {categoryName}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chipContainer: {
    borderRadius: 99,
    paddingHorizontal: wp * 0.03,
    paddingVertical: hp * 0.006,
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    gap: wp * 0.02,
  },

  iconContainer: {
    padding: sp * 1.6,
    borderRadius: 99,
  },

  categoryNameTextStyle: {
    fontSize: fs * 16,
    fontWeight: "500",
  },
});
