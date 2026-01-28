import {
  ActivityIndicator,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import React, { Dispatch, SetStateAction } from "react";
import TrendHeader from "./TrendHeader";
import { TimeRange } from "../../screen/AnalyticScreen/AnalyticScreen";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import TrendLineGraph from "./TrendLineGraph";
import { TransactionWithCategory } from "../../types/transactionDataType";
import { useTrendData } from "../../hook/useTrendData";
import { BlurView } from "@react-native-community/blur";

interface SpendingTrendGraphType {
  selectedTimeRange: TimeRange;
  setSelectedTimeRange: Dispatch<SetStateAction<TimeRange>>;
  data: TransactionWithCategory[];
  loading: boolean;
}
export default function SpendingTrendGraph({
  selectedTimeRange,
  setSelectedTimeRange,
  data,
  loading,
}: SpendingTrendGraphType) {
  const isDark = useColorScheme() === "dark";
  const { graphData, totalAmount } = useTrendData(data, selectedTimeRange);

  return (
    <>
      <View style={{}}>
        {loading && (
          <>
            <BlurView
              blurAmount={2.2}
              blurType={isDark ? "dark" : "light"}
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                zIndex: 1,
                borderRadius: sp * 3,
              }}
            />

            <View
              style={{
                position: "absolute",
                zIndex: 2,
                height: "100%",
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "row",
                gap: 10,
              }}
            >
              <Text
                style={{
                  fontWeight: "900",
                  color: isDark
                    ? color.dark.PrimaryText
                    : color.light.PrimaryText,

                  fontSize: fs * 20,
                  textAlign: "center",
                }}
              >
                Loading
              </Text>
              <ActivityIndicator
                size={"small"}
                color={
                  isDark
                    ? color.dark.PrimaryBluePressed
                    : color.light.PrimaryBluePressed
                }
              />
            </View>
          </>
        )}

        {graphData.length === 0 && (
          <>
            <BlurView
              blurAmount={3}
              blurType={isDark ? "dark" : "light"}
              style={{
                width: "100%",
                height: "100%",
                position: "absolute",
                zIndex: 1,
                borderRadius: sp * 3,
              }}
            />

            <View
              style={{
                position: "absolute",
                zIndex: 2,
                height: "100%",
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontWeight: "900",
                  color: isDark
                    ? color.dark.PrimaryText
                    : color.light.PrimaryText,

                  fontSize: fs * 20,
                }}
              >
                No Data Available.
              </Text>
            </View>
          </>
        )}

        <View
          style={[
            styles.graphContainer,
            {
              backgroundColor: isDark
                ? color.dark.TertiaryBackground
                : color.light.TertiaryBackground,
            },
          ]}
        >
          <TrendHeader
            selectedTimeRange={selectedTimeRange}
            setSelectedTimeRange={setSelectedTimeRange}
            totalAmount={totalAmount}
          />

          <TrendLineGraph
            selectedTimeRange={selectedTimeRange}
            graphData={graphData}
          />
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  graphContainer: {
    paddingHorizontal: wp * 0.022,
    paddingVertical: hp * 0.03,
    borderRadius: sp * 3,
  },
});
