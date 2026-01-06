import {
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import { TimeRange } from "../../screen/AnalyticScreen/AnalyticScreen";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

interface TimeRangeSegmentedControlType {
  selectedTimeRange: TimeRange;
  setSelectedTimeRange: Dispatch<SetStateAction<TimeRange>>;
}
export default function TimeRangeSegmentedControl({
  selectedTimeRange,
  setSelectedTimeRange,
}: TimeRangeSegmentedControlType) {
  const isDark = useColorScheme() === "dark";

  const getTouchableBgColor = (
    isDark: boolean,
    option: TimeRange,
    selectedTimeRange: TimeRange,
  ) => {
    if (option === selectedTimeRange) {
      return isDark
        ? color.dark.PrimaryBlueAccent
        : color.light.PrimaryBlueAccent;
    }

    return "transparent";
  };

  return (
    <View
      style={[
        styles.sagmentControllerContainer,
        {
          backgroundColor: isDark
            ? color.dark.CardSurface
            : color.light.CardSurface,
        },
      ]}
    >
      <TouchableOpacity
        onPress={() => setSelectedTimeRange("weekly")}
        style={[
          styles.touchableStyle,
          {
            backgroundColor: getTouchableBgColor(
              isDark,
              "weekly",
              selectedTimeRange,
            ),
          },
        ]}
      >
        <Text
          style={[
            styles.sagmentControllerTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          Weekly
        </Text>
      </TouchableOpacity>

      <View
        style={[
          styles.divider,
          { borderColor: isDark ? color.dark.Divider : color.light.Divider },
        ]}
      />

      <TouchableOpacity
        onPress={() => setSelectedTimeRange("daily")}
        style={[
          styles.touchableStyle,
          {
            backgroundColor: getTouchableBgColor(
              isDark,
              "daily",
              selectedTimeRange,
            ),
          },
        ]}
      >
        <Text
          style={[
            styles.sagmentControllerTextStyle,
            {
              color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
            },
          ]}
        >
          Daily
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  sagmentControllerContainer: {
    borderRadius: sp * 2,
    paddingHorizontal: wp * 0.02,
    paddingVertical: hp * 0.006,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },

  touchableStyle: {
    borderRadius: sp * 2,
    paddingVertical: hp * 0.008,
    paddingHorizontal: wp * 0.02,

    justifyContent: "center",
    alignItems: "center",
    width: wp * 0.18,
  },

  divider: {
    width: 1,
    height: 20,
    borderRadius: 99,
    borderWidth: 1,
  },

  sagmentControllerTextStyle: {
    fontWeight: "600",
    fontSize: fs * 12,
  },
});
