import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React from "react";
import { hp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

export default function Divider() {
  const isDark = useColorScheme() === "dark";

  return (
    <View
      style={{
        height: hp * 0.002,
        width: "95%",
        borderRadius: 99,
        backgroundColor: isDark ? color.dark.Divider : color.light.Divider,
        marginVertical: hp * 0.01,
        alignSelf: "center",
      }}
    />
  );
}

const styles = StyleSheet.create({});
