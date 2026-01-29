import { FlatList, StyleSheet, View } from "react-native";
import MonthFilterChip from "../MonthFilterChip/MonthFilterChip";
import { hp, sp, wp } from "../../../constant/RESPONSIVE";
import { useEffect, useRef } from "react";
import { MONTH } from "../../../MockData/Months";

const CHIP_WIDTH = wp * 0.27;
const CHIP_GAP = wp * 0.03;

interface MonthFilterRowType {
  selectedMonth: number;
  setSelectedMonth: React.Dispatch<React.SetStateAction<number>>;
}

export default function MonthFilterRow({
  selectedMonth,
  setSelectedMonth,
}: MonthFilterRowType) {
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    const index = MONTH.findIndex((m) => m.value === selectedMonth);

    if (index >= 0) {
      requestAnimationFrame(() => {
        listRef.current?.scrollToIndex({
          index,
          animated: true,
          viewPosition: 0,
        });
      });
    }
  }, [selectedMonth]);

  return (
    <View>
      <FlatList
        ref={listRef}
        data={MONTH}
        keyExtractor={(item) => item.key.toString()}
        renderItem={({ item }) => (
          <MonthFilterChip
            monthName={item.monthName}
            value={item.value}
            isSelected={selectedMonth === item.value}
            setSelectedMonth={setSelectedMonth}
          />
        )}
        getItemLayout={(_, index) => ({
          length: CHIP_WIDTH + CHIP_GAP,
          offset: (CHIP_WIDTH + CHIP_GAP) * index,
          index,
        })}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          gap: sp * 5,
          paddingVertical: hp * 0.01,
          paddingHorizontal: wp * 0.01,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
