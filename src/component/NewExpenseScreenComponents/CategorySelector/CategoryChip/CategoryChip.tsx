import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { fs, hp, sp, wp } from "../../../../constant/RESPONSIVE";
import { color } from "../../../../constant/COLOR";
import { CATEGORY_ICONS } from "../../../../constant/CATEGORYICONS";
import { hexToRgbaFromPercent } from "../../../../util/color";

interface CategoryChipType {
  id: number | undefined;
  categoryName: string;
  categoryIcon: keyof typeof CATEGORY_ICONS;
  categoryIconColor: string;
  categoryIconColorLight: string;

  selectedCategory: number | undefined;
  setSelectedCategory: (id: number | undefined) => void;
}

export default function CategoryChip({
  id,
  categoryName,
  categoryIcon,
  categoryIconColor,
  selectedCategory,
  setSelectedCategory,
  categoryIconColorLight,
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
              ? hexToRgbaFromPercent(
                  isDark ? categoryIconColor : categoryIconColorLight,
                  25,
                )
              : isDark
              ? color.dark.PrimaryBackground
              : color.light.PrimaryBackground,
          borderWidth: 1,
          borderColor:
            selectedCategory === id
              ? hexToRgbaFromPercent(
                  isDark ? categoryIconColor : categoryIconColorLight,
                  10,
                )
              : isDark
              ? color.dark.BorderSubtle
              : color.light.BorderSubtle,
        },
      ]}
      onPress={() => setSelectedCategory(id)}
    >
      <View
        style={[
          styles.iconContainer,
          {
            backgroundColor: hexToRgbaFromPercent(
              isDark
                ? color.dark.PrimaryBackground
                : color.light.PrimaryBackground,
              100,
            ),

            borderWidth: 0.8,
            borderColor: hexToRgbaFromPercent(
              isDark ? categoryIconColor : categoryIconColorLight,
              80,
            ),
          },
        ]}
      >
        {Icon && (
          <Icon
            size={fs * 18}
            color={isDark ? categoryIconColor : categoryIconColorLight}
            strokeWidth={3}
          />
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
    padding: sp * 1.8,
    borderRadius: 99,
  },

  categoryNameTextStyle: {
    fontSize: fs * 16,
    fontWeight: "500",
  },
});
