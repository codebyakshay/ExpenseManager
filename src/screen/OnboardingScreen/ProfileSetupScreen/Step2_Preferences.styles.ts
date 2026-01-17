import { StyleSheet } from "react-native";
import { fs, hp, wp } from "../../../constant/RESPONSIVE";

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

  labelContainer: {
    marginVertical: wp * 0.035,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  labelTextStyle: {
    fontSize: fs * 14,
    fontWeight: "600",
    lineHeight: 30,
  },

  currencyContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
  },

  languageSupportContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 10,
  },

  btnContainer: {
    position: "absolute",
    width: "100%",
  },
});
