import React from "react";
import {
  StyleSheet,
  View,
  useColorScheme,
  ViewStyle,
  StyleProp,
} from "react-native";
import { hp, sp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";

export interface ProgressBarSegment {
  id: string | number;
  color: string;
  weight: number;
}

interface MultiSegmentProgressBarProps {
  segments: ProgressBarSegment[];
  trackStyle?: StyleProp<ViewStyle>;
  segmentStyle?: StyleProp<ViewStyle>;
}

const MultiSegmentProgressBar: React.FC<MultiSegmentProgressBarProps> = ({
  segments,
  trackStyle,
  segmentStyle,
}) => {
  const isDark = useColorScheme() === "dark";

  return (
    <View
      style={[
        styles.progressBarTrack,
        {
          backgroundColor: isDark ? color.dark.TertiaryBackground : "#F0F0F0",
        },
        trackStyle,
      ]}
    >
      {segments?.map((segment) => (
        <View
          key={segment.id}
          style={[
            {
              width: `${segment.weight}%`,
              minWidth: 2, // Ensure tiny segments (like 4KB) are visible
              height: "100%",
              backgroundColor: segment.color,
            },
            segmentStyle,
          ]}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  progressBarTrack: {
    width: "100%",
    height: hp * 0.012,
    borderRadius: sp * 2,
    flexDirection: "row",
    overflow: "hidden",
  },
});

export default MultiSegmentProgressBar;
