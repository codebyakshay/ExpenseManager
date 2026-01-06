import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { hp, wp } from "../../constant/RESPONSIVE";
import * as Progress from "react-native-progress";

export default function ProgressBarForCategoryItem() {
  return (
    <View style={styles.progressBarContainer}>
      {/* <Text style={styles.percentageTextStyle}>80%</Text> */}

      <View style={{ justifyContent: "center", alignItems: "center" }}>
        <Progress.Bar progress={0.8} width={wp * 0.85} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  progressBarContainer: {
    // marginVertical: hp * 0.006,
    width: "100%",
    justifyContent: "center",
    // alignItems: "center",
  },
  percentageTextStyle: {
    textAlign: "right",
  },
});
