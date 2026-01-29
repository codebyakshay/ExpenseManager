import { StyleSheet } from "react-native";
import { fs, wp } from "../../constant/RESPONSIVE";

export const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  userDetailContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  avatarContainer: {
    height: wp * 0.11,
    width: wp * 0.11,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },

  avtarImageStyle: {
    height: wp * 0.11,
    width: wp * 0.11,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },

  userDetails: {
    flexDirection: "column",
  },

  welcomeTextStyle: {
    fontWeight: "200",
    fontSize: fs * 16,
  },

  usernameTextStyle: {
    fontWeight: "600",
    fontSize: fs * 18,
  },

  rightContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  iconBackgroundCircle: {
    height: wp * 0.07,
    width: wp * 0.07,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 99,
  },
});
