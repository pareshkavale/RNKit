import { MD3LightTheme } from "react-native-paper";

// Custom colors
type CustomColors = {
  title: string;
  brandSecondary: string;
  iconColor:string;
  textColor:string;
  textMutedColor:string;
  textHintColor:string;
  warning:string;
  info:string;
  success:string;
};

export type CustomTheme = typeof MD3LightTheme & {
  custom?: string;
  colors: typeof MD3LightTheme.colors & CustomColors;
};