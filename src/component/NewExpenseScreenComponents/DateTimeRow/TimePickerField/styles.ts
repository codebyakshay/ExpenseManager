import { StyleSheet } from "react-native";
import { fs, hp, sp, wp } from "../../../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  pickerBtnContainer: {
    width: "48%",
  },

  inputLabelContainer: {
    marginVertical: hp * 0.01,
  },
  inputLabelTextStyle: {
    fontWeight: "500",
    fontSize: fs * 16,
  },

  inputBox: {
    height: hp * 0.065,
    backgroundColor: "red",
    borderRadius: sp * 3,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    gap: wp * 0.04,
    paddingHorizontal: wp * 0.04,
  },
});
