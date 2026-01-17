import { StyleSheet } from "react-native";
import { fs, hp, sp, wp } from "../../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  headerTextContainer: {},
  headerTextStyle: {
    fontWeight: "500",
  },

  titleContainer: {},
  titleTextStyle: {
    fontSize: fs * 50,
    fontWeight: "900",
  },

  subTitleContainer: {
    marginTop: wp * 0.03,
  },

  subTitleTextStyle: {
    fontSize: fs * 18,
    fontWeight: "400",
  },

  fieldBoxContainer: {
    paddingHorizontal: wp * 0.03,
    marginTop: hp * 0.04,
  },

  labelContainer: {
    marginHorizontal: wp * 0.03,
  },

  labelTextStyle: {
    fontSize: fs * 14,
    fontWeight: "600",
    lineHeight: 30,
  },

  fieldContainer: {
    paddingVertical: hp * 0.02,
    borderRadius: sp * 8,
    // alignItems: "center",
    justifyContent: "center",
    gap: 5,
  },

  currencySymTextStyle: {
    fontSize: fs * 30,
    fontWeight: "700",
    // paddingHorizontal: wp * 0.05,
  },

  inputFieldStyle: {
    justifyContent: "center",
    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.03,
    borderRadius: 8,
    fontSize: fs * 18,
  },

  quickSelectChipContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
    paddingHorizontal: wp * 0.05,
  },

  proTipSection: {
    paddingHorizontal: wp * 0.03,
    marginTop: hp * 0.02,
  },

  proTipContainer: {
    borderRadius: sp * 4,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    justifyContent: "flex-start",
    paddingVertical: hp * 0.01,
    paddingHorizontal: wp * 0.05,

    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },

  protipTextStyle: {
    fontSize: fs * 14,
    fontWeight: "500",
    lineHeight: 20,
  },

  btnContainer: {
    position: "absolute",
    width: "100%",
    bottom: hp * 0.03,
  },
});
