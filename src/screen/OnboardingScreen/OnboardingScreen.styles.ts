import { StyleSheet } from "react-native";
import { fs, hp, wp } from "../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  skipBtnContainer: {
    position: "absolute",
    right: wp * 0.08,
    marginTop: hp * 0.08,
    zIndex: 1,
  },
  skipBtnTextStyle: {
    fontSize: fs * 16,
    fontWeight: "500",
    textDecorationLine: "underline",
  },

  flatlistItemContainerStyle: {},

  btnContainer: {
    paddingVertical: hp * 0.05,
    paddingHorizontal: wp * 0.04,
  },
});
