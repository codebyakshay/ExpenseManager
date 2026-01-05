import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import MultilineInput from "../MultilineInput/MultilineInput";
import { fs, hp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";

interface NotesInputType {
  label: string;
  placeholder: string;

  note: string | undefined;
  setNote: Dispatch<SetStateAction<string | undefined>>;
}

export default function NotesInput({
  label,
  placeholder,
  note,
  setNote,
}: NotesInputType) {
  const isDark = useColorScheme() === "dark";

  return (
    <View>
      <View style={styles.inputLabelContainer}>
        <Text
          style={[
            styles.inputLabelTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          {label}
        </Text>
      </View>

      <MultilineInput placeholder={placeholder} note={note} setNote={setNote} />
    </View>
  );
}

const styles = StyleSheet.create({
  inputLabelContainer: {
    marginVertical: hp * 0.01,
  },
  inputLabelTextStyle: {
    fontWeight: "500",
    fontSize: fs * 16,
  },
});
