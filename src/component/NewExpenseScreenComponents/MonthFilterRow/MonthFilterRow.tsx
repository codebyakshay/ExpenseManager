import { FlatList, ScrollView, StyleSheet, View } from "react-native";
import MonthFilterChip from "../MonthFilterChip/MonthFilterChip";
import { hp, sp, wp } from "../../../constant/RESPONSIVE";
import { useEffect, useRef, useState } from "react";

const CHIP_WIDTH = wp * 0.27;
const CHIP_GAP = wp * 0.03;

const data = [
  { key: 1, monthName: "January", value: 1 },
  { key: 2, monthName: "February", value: 2 },
  { key: 3, monthName: "March", value: 3 },
  { key: 4, monthName: "April", value: 4 },
  { key: 5, monthName: "May", value: 5 },
  { key: 6, monthName: "June", value: 6 },
  { key: 7, monthName: "July", value: 7 },
  { key: 8, monthName: "August", value: 8 },
  { key: 9, monthName: "September", value: 9 },
  { key: 10, monthName: "October", value: 10 },
  { key: 11, monthName: "November", value: 11 },
  { key: 12, monthName: "December", value: 12 },
];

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
    const index = data.findIndex((m) => m.value === selectedMonth);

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
    <FlatList
      ref={listRef}
      data={data}
      keyExtractor={(item) => item.key.toString()}
      renderItem={({ item }) => (
        <MonthFilterChip
          monthName={item.monthName}
          value={item.value}
          selectedMonth={selectedMonth}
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
      style={{ borderRadius: 99, width: "100%" }}
    />
  );
}

const styles = StyleSheet.create({});
