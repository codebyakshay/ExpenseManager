import {
  StyleSheet,
  Text,
  TextInput,
  useColorScheme,
  View,
} from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import { color } from "../../../constant/COLOR";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";

interface MultilineInputProps {
  placeholder: string;

  note: string | undefined;
  setNote: Dispatch<SetStateAction<string | undefined>>;
  numberOfLines?: number;
}

export default function MultilineInput({
  placeholder,
  note,
  setNote,
  numberOfLines = 4,
}: MultilineInputProps) {
  const isDark = useColorScheme() === "dark";

  return (
    <View style={styles.container}>
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder={placeholder}
        placeholderTextColor={
          isDark ? color.dark.TertiaryText : color.light.TertiaryText
        }
        multiline
        numberOfLines={numberOfLines}
        textAlignVertical="top"
        returnKeyType="default"
        style={[
          styles.input,
          {
            backgroundColor: isDark
              ? color.dark.TertiaryBackground
              : color.light.TertiaryBackground,

            color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: hp * 0.01,
  },

  input: {
    maxHeight: hp * 0.13,
    minHeight: hp * 0.1,
    paddingHorizontal: wp * 0.05,
    paddingVertical: hp * 0.02,

    fontSize: fs * 22,
    borderRadius: sp * 3,
  },
});
