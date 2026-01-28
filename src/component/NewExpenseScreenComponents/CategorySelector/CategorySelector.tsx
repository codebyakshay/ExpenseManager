import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import CategoryChip from "./CategoryChip/CategoryChip";
import { useCallback, useEffect, useRef } from "react";
import { CategoryDataType } from "../../../types/categoryDataType";
import { fs, hp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import { CategoryIconName } from "../../../constant/CATEGORYICONS";
import { DataSourceType } from "../../../screen/AddExpenseScreen/AddExpenseScreen";
import { WandSparkles } from "lucide-react-native";

interface CategorySelectorType {
  selectedCategory: number | undefined;
  setSelectedCategory: (id: number | undefined) => void;
  label: string;
  categoryData: CategoryDataType[];
  isCategoryLoading: boolean;

  source: DataSourceType;
}

export default function CategorySelector({
  selectedCategory,
  setSelectedCategory,
  label,
  categoryData,
  isCategoryLoading,
  source,
}: CategorySelectorType) {
  const isDark = useColorScheme() === "dark";
  const listRef = useRef<FlatList>(null);
  const scrollToCategory = useCallback(
    (id: number) => {
      if (!listRef.current || !categoryData || categoryData.length === 0)
        return;

      const index = categoryData.findIndex((item) => item.id === id);
      if (index === -1) return;

      requestAnimationFrame(() => {
        try {
          listRef.current?.scrollToIndex({
            index,
            animated: true,
            viewPosition: 0.2,
          });
        } catch (error) {
          console.warn("Scroll failed:", error);
        }
      });
    },
    [categoryData],
  );

  useEffect(() => {
    if (selectedCategory !== undefined) {
      scrollToCategory(selectedCategory);
    }
  }, [selectedCategory, scrollToCategory]);

  if (isCategoryLoading) {
    return (
      <View style={styles.pickerBtnContainer}>
        <ActivityIndicator
          color={isDark ? color.dark.PrimaryText : color.light.PrimaryText}
        />
      </View>
    );
  }

  if (!categoryData || categoryData.length === 0) {
    return (
      <View style={styles.pickerBtnContainer}>
        <Text
          style={{
            color: isDark
              ? color.dark.SecondaryText
              : color.light.SecondaryText,
          }}
        >
          No categories available
        </Text>
      </View>
    );
  }

  return (
    <>
      <View style={styles.pickerBtnContainer}>
        <View style={styles.inputLabelContainer}>
          <Text
            style={[
              styles.inputLabelTextStyle,
              {
                color: isDark
                  ? color.dark.PrimaryText
                  : color.light.PrimaryText,
              },
            ]}
          >
            {label}
          </Text>

          <View>
            {source === "AI" && (
              <WandSparkles
                color={
                  isDark
                    ? color.dark.PrimaryBlueAccent
                    : color.light.PrimaryBlueAccent
                }
                size={fs * 14}
              />
            )}
          </View>
        </View>

        <FlatList
          horizontal
          ref={listRef}
          data={categoryData}
          extraData={{ selectedCategory }}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View>
              <CategoryChip
                id={item.id}
                categoryIcon={item.category_icon_name as CategoryIconName}
                categoryIconColor={item.category_color}
                categoryIconColorLight={item.category_color_light}
                categoryName={item.category_name}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            </View>
          )}
          showsHorizontalScrollIndicator={false}
          onScrollToIndexFailed={(info) => {
            const wait = new Promise((resolve) => setTimeout(resolve, 200));
            wait.then(() => {
              listRef.current?.scrollToIndex({
                index: info.index,
                animated: true,
                viewPosition: 0.5,
              });
            });
          }}
          contentContainerStyle={{
            paddingHorizontal: 16,
            gap: 10,
          }}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  pickerBtnContainer: {
    width: "100%",
  },

  inputLabelContainer: {
    marginBottom: hp * 0.01,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  inputLabelTextStyle: {
    fontWeight: "500",
    fontSize: fs * 16,
  },
});
