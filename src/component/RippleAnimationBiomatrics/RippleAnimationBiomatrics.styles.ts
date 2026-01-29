import { StyleSheet } from "react-native";
import { hp, wp } from "../../constant/RESPONSIVE";

const SIZE = wp * 0.3;

export const styles = StyleSheet.create({
  wrapper: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: wp * 0.05,
  },
  biomatricIconContainer: {
    width: SIZE,
    height: SIZE,
    marginVertical: hp * 0.03,

    justifyContent: "center",
    alignItems: "center",

    borderRadius: 999,

    elevation: 5,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,

    overflow: "visible",
  },

  ripple: {
    position: "absolute",
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
  },
});
