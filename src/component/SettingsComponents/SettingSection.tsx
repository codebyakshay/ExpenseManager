import { StyleSheet, Text, useColorScheme, View } from "react-native";
import React, { PropsWithChildren } from "react";
import { color } from "../../constant/COLOR";
import { hp, sp, wp } from "../../constant/RESPONSIVE";
import Divider from "../../component/Divider/Divider";

export type SettingSectionColorType =
  | "default"
  | "success"
  | "warning"
  | "error";

interface SettingSectionType extends PropsWithChildren {
  settingSectionTitle: string;
  settingSectionTitleColor?: string;
  type?: SettingSectionColorType;
}

export default function SettingSection({
  children,
  settingSectionTitle,
  settingSectionTitleColor,
  type = "default",
}: SettingSectionType) {
  const isDark = useColorScheme() === "dark";

  const getTitleColor = () => {
    if (settingSectionTitleColor) return settingSectionTitleColor;

    switch (type) {
      case "success":
        return isDark ? color.dark.SuccessSynced : color.light.SuccessSynced;
      case "warning":
        return isDark ? color.dark.Warning : color.light.Warning;
      case "error":
        return isDark ? color.dark.Error : color.light.Error;
      default:
        return isDark ? color.dark.IconPrimary : color.light.IconPrimary;
    }
  };

  const titleColor = getTitleColor();

  const renderedChildren = React.Children.toArray(children).map(
    (child, index, array) => {
      const isLast = index === array.length - 1;
      return (
        <React.Fragment key={index}>
          {child}
          {!isLast && <Divider />}
        </React.Fragment>
      );
    },
  );

  return (
    <>
      <View style={styles.settingSectionTitleContainer}>
        <Text style={[styles.storageLabelTextStyle, { color: titleColor }]}>
          {settingSectionTitle}
        </Text>
      </View>
      <View
        style={[
          styles.settingSectionContainer,
          {
            backgroundColor: isDark
              ? color.dark.SecondaryBackground
              : color.light.SecondaryBackground,
          },
        ]}
      >
        {renderedChildren}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  settingSectionContainer: {
    borderRadius: sp * 3,
    paddingVertical: hp * 0.015,
    paddingHorizontal: wp * 0.03,
  },

  settingSectionTitleContainer: {
    marginVertical: wp * 0.025,
  },

  storageLabelTextStyle: {},
});
