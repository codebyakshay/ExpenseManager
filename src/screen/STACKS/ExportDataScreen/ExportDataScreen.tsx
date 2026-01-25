import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  useColorScheme,
  View,
} from "react-native";
import { BlurView } from "@react-native-community/blur";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";
import { color } from "../../../constant/COLOR";
import { useCallback, useState } from "react";
import {
  ChartNoAxesCombined,
  ChartPie,
  FileSpreadsheet,
  FileText,
  Scroll,
  Sheet,
  StickyNote,
} from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { hexToRgbaFromPercent } from "../../../util/color";
import { useNavigation } from "@react-navigation/native";
import CustomSwitch from "../../../component/CustomSwitch/CustomSwitch";
import Divider from "../../../component/Divider/Divider";
import Button from "../../../component/Button/Button";
import { getMonthNameFromNumber } from "../../../util/date";
import { useExportData } from "../../../hook/useExportData";

const dateSelectOptions = [
  { key: 1, value: "Yesterday" },
  { key: 2, value: "Today" },
  { key: 3, value: "This Week" },
  { key: 4, value: "This Month" },
  { key: 5, value: "Custom Select" },
];

const ExportFormatOptions = [
  { key: 1, value: "PDF", icon: <FileText size={fs * 30} /> },
  { key: 2, value: "CSV", icon: <FileSpreadsheet size={fs * 30} /> },
  { key: 3, value: "XLSX", icon: <Sheet size={fs * 30} /> },
];

type selectedDateRange = 1 | 2 | 3 | 4;

type selectedExportFormat = 1 | 2 | 3;

export default function ExportDataScreen() {
  const navigation = useNavigation();
  const isDark = useColorScheme() === "dark";
  const { startExport, loading } = useExportData();

  const [selectedTimeRange, setSelectedTimeRange] = useState<
    selectedDateRange | number
  >(2);
  const [selectedExportFormat, setSelectedExportFormat] = useState<
    selectedExportFormat | number
  >(1);

  const handleExportBtn = useCallback(() => {
    startExport(selectedTimeRange, selectedExportFormat);
  }, [selectedTimeRange, selectedExportFormat]);

  return (
    <View
      style={{
        backgroundColor: isDark
          ? color.dark.PrimaryBackground
          : color.light.PrimaryBackground,

        flex: 1,
      }}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        <BlurView
          style={styles.mainBlurView}
          blurType={isDark ? "dark" : "light"}
          blurAmount={40}
        >
          <SafeAreaView style={{ flex: 1 }}>
            {/* <--- BOX SECTION --- > */}
            <View
              style={{
                flex: 0.8,
                zIndex: 10,
                alignItems: "center",
                justifyContent: "center",
                marginTop: hp * 0.02,
              }}
            >
              <BlurView
                style={[
                  styles.BoxWithIconContainerBlurView,
                  {
                    zIndex: 15,
                    transform: [{ rotate: "-10deg" }],
                    right: wp * 0.48,

                    borderWidth: 3,
                    borderColor: isDark
                      ? hexToRgbaFromPercent(color.dark.PrimaryBluePressed, 20)
                      : hexToRgbaFromPercent(
                          color.light.PrimaryBluePressed,
                          20,
                        ),
                  },
                ]}
                blurType={isDark ? "light" : "dark"}
                blurAmount={1}
              >
                <ChartNoAxesCombined
                  color={isDark ? color.dark.Golden : color.light.Golden}
                  size={fs * 40}
                />
              </BlurView>

              <BlurView
                style={[
                  styles.BoxWithIconContainerBlurView,
                  {
                    zIndex: 14,
                    transform: [{ rotate: "2deg" }],
                    right: wp * 0.25,
                  },
                ]}
                blurType={isDark ? "dark" : "light"}
                blurAmount={5}
              >
                <ChartPie
                  color={
                    isDark
                      ? color.dark.SuccessSynced
                      : color.light.SuccessSynced
                  }
                  size={fs * 40}
                />
              </BlurView>
            </View>

            {/* <--- MAIN SECTION --- > */}

            <View
              style={{
                flex: 2,
                paddingTop: hp * 0.05,
                paddingHorizontal: wp * 0.04,
              }}
            >
              {/* <--- SELECT DATE RANGE --- > */}

              <View style={styles.selectDateRangeContainer}>
                <View style={styles.selectDateRangeLabelContainer}>
                  <Text
                    style={[
                      styles.selectDateRangeLabelTextStyle,
                      {
                        color: isDark
                          ? color.dark.SecondaryText
                          : color.light.SecondaryText,
                      },
                    ]}
                  >
                    SELECT DATE RANGE
                  </Text>
                </View>

                <View style={styles.selectDateRangeChipContainer}>
                  <BlurView
                    style={[
                      styles.selectDateRangeSegment,
                      {
                        borderColor: isDark
                          ? color.dark.Divider
                          : color.light.Divider,
                      },
                    ]}
                    blurType={!isDark ? "light" : "dark"}
                    blurAmount={1}
                  >
                    <ScrollView
                      horizontal
                      showsHorizontalScrollIndicator={false}
                      contentContainerStyle={{ gap: 10 }}
                      style={{ borderRadius: sp * 6 }}
                    >
                      {dateSelectOptions.map((item, index) => {
                        const isActive: boolean =
                          selectedTimeRange === item.key;

                        const textColor = isActive
                          ? isDark
                            ? color.dark.PrimaryText
                            : color.light.PrimaryText
                          : isDark
                          ? color.dark.SecondaryText
                          : color.light.SecondaryText;

                        const chipBackgroundColor = isActive
                          ? isDark
                            ? color.dark.PrimaryBluePressed
                            : color.light.PrimaryBluePressed
                          : "transparent";

                        return (
                          <TouchableOpacity
                            key={index * item.key}
                            onPress={() => setSelectedTimeRange(item.key)}
                            style={[
                              styles.chip,
                              {
                                backgroundColor: chipBackgroundColor,
                              },
                            ]}
                          >
                            <Text
                              style={[
                                styles.chipTextStyle,
                                { color: textColor },
                              ]}
                            >
                              {item.value}
                            </Text>
                          </TouchableOpacity>
                        );
                      })}
                    </ScrollView>
                  </BlurView>
                </View>

                {/* <--- EXPORT FORMAT--- > */}
                <View style={styles.selectDateRangeLabelContainer}>
                  <Text
                    style={[
                      styles.selectDateRangeLabelTextStyle,
                      {
                        color: isDark
                          ? color.dark.SecondaryText
                          : color.light.SecondaryText,
                      },
                    ]}
                  >
                    EXPORT FORMAT
                  </Text>
                </View>

                <View style={styles.exportFormatChipContainer}>
                  {ExportFormatOptions.map((item, index) => {
                    const isActive: boolean = selectedExportFormat === item.key;

                    const chipBackgroundColor: string = isActive
                      ? isDark
                        ? color.dark.PrimaryBluePressed
                        : color.light.PrimaryBluePressed
                      : "transparent";

                    const chipTextColor: string = isActive
                      ? isDark
                        ? color.dark.PrimaryText
                        : color.light.PrimaryText
                      : isDark
                      ? color.dark.SecondaryText
                      : color.light.SecondaryText;

                    return (
                      <BlurView
                        style={styles.exportFormatChip}
                        key={item.key * index}
                        blurAmount={100}
                        blurRadius={1}
                        blurType={isDark ? "dark" : "light"}
                      >
                        <TouchableOpacity
                          activeOpacity={isActive ? 1 : 0.5}
                          onPress={() => setSelectedExportFormat(item.key)}
                          style={[
                            styles.exportFormatChip,
                            {
                              backgroundColor: chipBackgroundColor,
                              gap: 5,
                            },
                          ]}
                        >
                          {item.icon}
                          <Text
                            style={[
                              styles.exportFormatChipTextStyle,
                              { color: chipTextColor },
                            ]}
                          >
                            {isActive && item.value}
                          </Text>
                        </TouchableOpacity>
                      </BlurView>
                    );
                  })}
                </View>
              </View>
            </View>

            {/* <--- Export Btn Section --- > */}
            <View style={styles.exportBtnContainer}>
              <Button
                title="EXPORT"
                onPress={handleExportBtn}
                isLoading={loading}
              />
            </View>
          </SafeAreaView>
        </BlurView>

        <View
          style={{
            height: wp * 0.5,
            width: wp * 0.5,
            borderRadius: 99,
            backgroundColor: isDark
              ? color.dark.PrimaryBlueAccent
              : color.light.PrimaryBlueAccent,
            alignSelf: "center",
            position: "absolute",
            top: hp * 0.1,
            zIndex: -99,
          }}
        />

        <View
          style={{
            height: wp * 0.8,
            width: wp * 0.5,
            backgroundColor: isDark ? color.dark.Golden : color.light.Golden,
            alignSelf: "center",
            position: "absolute",
            top: hp * 0.4,
            zIndex: -99,
          }}
        />
      </ScrollView>

      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={{
          position: "absolute",
          backgroundColor: isDark
            ? color.dark.TertiaryBackground
            : color.light.TertiaryBackground,

          height: wp * 0.1,
          width: wp * 0.1,
          justifyContent: "center",
          alignItems: "center",
          top: hp * 0.06,
          right: wp * 0.05,
          zIndex: 999,
          borderRadius: 999,
          borderWidth: 1,
          borderColor: isDark ? color.dark.Divider : color.light.Divider,
        }}
      >
        <Text
          style={{
            fontWeight: "500",
            fontSize: fs * 22,
            color: isDark ? color.dark.PrimaryText : color.light.PrimaryText,
          }}
        >
          X
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  mainBlurView: {
    position: "absolute",
    zIndex: 99,
    height: hp,
    width: wp,
  },

  BoxWithIconContainerBlurView: {
    position: "absolute",
    height: hp * 0.28,
    width: wp * 0.33,
    borderRadius: sp * 5,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
  },

  selectDateRangeContainer: {},

  selectDateRangeLabelContainer: {
    marginTop: hp * 0.015,
  },
  selectDateRangeLabelTextStyle: {
    fontSize: fs * 14,
    fontWeight: "600",
  },

  selectDateRangeChipContainer: {
    //
    marginTop: hp * 0.015,
  },

  selectDateRangeSegment: {
    borderWidth: 1,

    width: "100%",
    padding: 5,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: sp * 6,
  },

  chip: {
    paddingHorizontal: wp * 0.05,
    paddingVertical: hp * 0.007,
    borderRadius: sp * 6,
  },

  chipTextStyle: {
    fontSize: fs * 16,
    fontWeight: "500",
  },

  exportFormatChipContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: hp * 0.015,
  },

  exportFormatChip: {
    width: wp * 0.25,
    height: wp * 0.25,
    borderRadius: sp * 4,

    justifyContent: "center",
    alignItems: "center",
  },

  exportFormatChipTextStyle: {
    fontSize: fs * 18,
    fontWeight: "600",
  },

  includeOptionsContainer: {
    marginTop: hp * 0.015,
    borderRadius: sp * 6,
    borderWidth: 1,
    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.03,
  },

  includeOptionsItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  includeOptionsItemLeftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  includeOptionsItemIconContainer: {
    borderRadius: 99,
    padding: 5,
    borderWidth: 1,
  },

  includeOptionsItemTextStyle: {
    fontWeight: "600",
    fontSize: fs * 18,
  },

  exportBtnContainer: {
    paddingHorizontal: wp * 0.04,
  },
});
