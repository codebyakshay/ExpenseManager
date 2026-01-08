import { StyleSheet } from "react-native";
import { fs, hp, sp } from "../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },

  topContainer: {
    // icon and description
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
  },

  logoContainer: {
    padding: sp * 6,
    borderRadius: sp * 3,

    justifyContent: "center",
    alignItems: "center",
  },
  descriptiveTextContainer: {
    marginTop: hp * 0.03,
  },

  textStyle: {
    fontSize: fs * 24,
    fontWeight: "600",
  },

  middleContainer: {
    // icon and animated biomatric logo and btn icons
    flex: 1,
    alignItems: "center",
  },

  btnContainer: {
    width: "100%",
  },

  bottomContainer: {
    // TOS
    flex: 0.5,
  },
});
