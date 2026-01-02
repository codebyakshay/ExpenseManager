import { StyleSheet, Text, View } from "react-native";
import React from "react";

interface DatePickerFieldType {
  placeholder: string;
  date: string;
  setDate: React.Dispatch<React.SetStateAction<string>>;
}

export default function DatePickerField({
  date,
  setDate,
  placeholder,
}: DatePickerFieldType) {
  return (
    <View>
      <Text>{placeholder}</Text>
    </View>
  );
}

const styles = StyleSheet.create({});
