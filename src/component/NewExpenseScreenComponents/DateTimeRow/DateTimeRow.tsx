import { StyleSheet, Text, View } from "react-native";
import DatePickerField from "./DatePickerField/DatePickerField";
import TimePickerField from "./TimePickerField/TimePickerField";
import { Dispatch } from "react";

interface DateTimeRowType {
  date: Date;
  setDate: Dispatch<React.SetStateAction<Date>>;

  time: string;
  setTime: Dispatch<React.SetStateAction<string>>;
}

export default function DateTimeRow({
  date,
  setDate,
  time,
  setTime,
}: DateTimeRowType) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <DatePickerField date={date} setDate={setDate} label="Date" />
      <TimePickerField time={time} setTime={setTime} label="Time" />
    </View>
  );
}

const styles = StyleSheet.create({});
