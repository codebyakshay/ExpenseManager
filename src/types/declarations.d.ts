declare module "react-native-options-menu" {
  import React from "react";
  import { ViewStyle, TextStyle } from "react-native";

  interface OptionsMenuProps {
    customButton?: React.ReactNode;
    destructiveIndex?: number;
    options: string[];
    actions: (() => void)[];
    button?: any;
    buttonStyle?: ViewStyle | TextStyle;
    textStyle?: TextStyle;
  }

  export default class OptionsMenu extends React.Component<OptionsMenuProps> {}
}
