import {
  DimensionValue,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from "react-native";
import React, { ReactNode } from "react";
import { fs, hp, sp, wp } from "../../constant/RESPONSIVE";
import { color } from "../../constant/COLOR";
import { truncate } from "../../util/string";

interface TransactionDetailItemContainerPropType {
  width?: DimensionValue;
  containerTitle: string;
  containerText: string | null | undefined;
  isCategory?: boolean;
  leftIcon: ReactNode;
}

export default function TransactionDetailItemContainer({
  width,
  containerTitle,
  containerText,
  isCategory = false,
  leftIcon,
}: TransactionDetailItemContainerPropType) {
  const isDark = useColorScheme() === "dark";
  const theme = isDark ? color.dark : color.light;

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.PrimaryBackground,
          borderColor: theme.BorderSubtle,
          width: width ? width : "45%",
        },
      ]}
    >
      <View style={styles.IconAndTitleContainer}>
        <View
          style={[styles.iconContainer, { backgroundColor: theme.CardSurface }]}
        >
          {leftIcon}
        </View>

        <View style={{ gap: 5 }}>
          <Text style={[styles.titleTextStyle, { color: theme.SecondaryText }]}>
            {containerTitle}
          </Text>

          <Text style={[styles.containerText, { color: theme.PrimaryText }]}>
            {isCategory
              ? truncate(containerText as string, 26)
              : truncate(containerText as string, 75)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: hp * 0.1,
    width: "45%",
    backgroundColor: "red",
    borderRadius: sp * 3,
    padding: sp * 3,
    borderWidth: 1,
  },

  iconContainer: {
    width: wp * 0.05,
    height: wp * 0.05,

    borderRadius: 99,
    justifyContent: "center",
    alignItems: "center",
  },
  IconAndTitleContainer: {
    flexDirection: "row",
    // alignItems: "center",
    gap: 5,
  },
  titleTextStyle: {
    fontSize: fs * 12,
    fontWeight: "300",
  },
  containerText: {
    fontSize: fs * 16,
    fontWeight: "400",
  },
});
