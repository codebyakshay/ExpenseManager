import { StyleSheet, Text, View } from "react-native";
import DatePickerField from "./DatePickerField/DatePickerField";
import TimePickerField from "./TimePickerField/TimePickerField";

interface DateTimeRowType {
  date: string;
  setDate: React.Dispatch<React.SetStateAction<string>>;
  time: string;
  setTime: React.Dispatch<React.SetStateAction<string>>;
}

export default function DateTimeRow({
  date,
  setDate,
  time,
  setTime,
}: DateTimeRowType) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center" }}>
      <DatePickerField date={date} setDate={setDate} placeholder={"Date"} />
      <TimePickerField />
    </View>
  );
}

const styles = StyleSheet.create({});
