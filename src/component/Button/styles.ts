import { StyleSheet } from "react-native";
import { fs, hp, sp } from "../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  btnContainer: {
    height: hp * 0.058,
    // width: wp * 0.95,
    borderRadius: sp * 3,
    justifyContent: "center",
    alignItems: "center",
  },

  btnTextStyle: {
    fontSize: fs * 22,
    fontWeight: "100",
  },
});
