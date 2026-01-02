import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React from "react";
import { styles } from "./styles";
import { color } from "../../constant/COLOR";

export default function TransactionSection({ day }: any) {
  const isDark = useColorScheme() === "dark";
  return (
    <View style={styles.sectionDayContainer}>
      <Text
        style={[
          styles.sectionDayTextStyle,
          {
            color: isDark ? color.dark.TertiaryText : color.light.TertiaryText,
          },
        ]}
      >
        {day}
      </Text>
    </View>
  );
}
