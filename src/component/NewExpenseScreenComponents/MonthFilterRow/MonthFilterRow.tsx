import { FlatList, StyleSheet, View } from "react-native";
import MonthFilterChip from "../MonthFilterChip/MonthFilterChip";
import { hp, sp, wp } from "../../../constant/RESPONSIVE";
import { memo, useCallback, useEffect, useRef } from "react";
import { MONTH } from "../../../MockData/Months";

const CHIP_WIDTH = wp * 0.27;
const CHIP_GAP = wp * 0.03;

interface MonthFilterRowType {
  selectedMonth: number;
  setSelectedMonth: React.Dispatch<React.SetStateAction<number>>;
}

function MonthFilterRow({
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

  const renderItem = useCallback(
    ({ item }: { item: (typeof MONTH)[number] }) => (
      <MonthFilterChip
        monthName={item.monthName}
        value={item.value}
        isSelected={selectedMonth === item.value}
        setSelectedMonth={setSelectedMonth}
      />
    ),
    [selectedMonth, setSelectedMonth],
  );

  const keyExtractor = useCallback(
    (item: (typeof MONTH)[number]) => item.key.toString(),
    [],
  );

  return (
    <View>
      <FlatList
        ref={listRef}
        data={MONTH}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        getItemLayout={(_, index) => ({
          length: CHIP_WIDTH + CHIP_GAP,
          offset: (CHIP_WIDTH + CHIP_GAP) * index,
          index,
        })}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.contentContainerStyle}
      />
    </View>
  );
}

export default memo(MonthFilterRow);

const styles = StyleSheet.create({
  contentContainerStyle: {
    gap: sp * 5,
    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.01,
  },
});
