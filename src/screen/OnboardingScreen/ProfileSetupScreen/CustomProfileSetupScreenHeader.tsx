import { StyleSheet, Text, View } from "react-native";
import React, { ReactNode } from "react";
import { hp } from "../../../constant/RESPONSIVE";

interface CustomProfileSetupScreenHeaderType {
  leftIcon?: ReactNode;
  centerText: ReactNode;
}

export default function CustomProfileSetupScreenHeader({
  leftIcon,
  centerText,
}: CustomProfileSetupScreenHeaderType) {
  return (
    <View style={styles.headerContainer}>
      <View>{leftIcon}</View>
      <View
        style={{
          justifyContent: "center",
          alignItems: "center",
          alignSelf: "center",
          width: "100%",
          zIndex: -99,
        }}
      >
        {centerText}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    width: "100%",
    alignItems: "center",
    marginTop: hp * 0.02,
    marginBottom: hp * 0.03,
  },
});
