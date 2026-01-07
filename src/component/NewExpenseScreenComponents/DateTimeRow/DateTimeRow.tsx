import { StyleSheet, Text, View } from "react-native";
import DatePickerField from "./DatePickerField/DatePickerField";
import TimePickerField from "./TimePickerField/TimePickerField";
import { Dispatch, SetStateAction } from "react";

interface DateTimeRowType {
  transactionDateTime: Date;
  setTransactionDateTime: Dispatch<SetStateAction<Date>>;
}

export default function DateTimeRow({
  transactionDateTime,
  setTransactionDateTime,
}: DateTimeRowType) {
  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <DatePickerField
        label="Date"
        transactionDateTime={transactionDateTime}
        setTransactionDateTime={setTransactionDateTime}
      />
      <TimePickerField
        label="Time"
        transactionDateTime={transactionDateTime}
        setTransactionDateTime={setTransactionDateTime}
      />
    </View>
  );
}

const styles = StyleSheet.create({});
