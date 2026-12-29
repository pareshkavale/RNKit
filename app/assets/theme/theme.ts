// theme.js
import {
  configureFonts,
  MD3DarkTheme,
  MD3LightTheme,
} from 'react-native-paper';
import { Colors } from './colors';

const fontConfig = {
  default: {
    fontFamily: 'Mulish-Bold',
    letterSpacing: 0,
  },
  displayLarge: {
    fontFamily: 'Mulish-Medium',
    fontWeight: '400',
    fontSize: 57,
    letterSpacing: 0,
    lineHeight: 64,
  },
  displayMedium: {
    fontFamily: 'Mulish-Medium',
    fontWeight: '400',
    fontSize: 45,
    letterSpacing: 0,
    lineHeight: 52,
  },
  displaySmall: {
    fontFamily: 'Mulish-Medium',
    fontWeight: '400',
    fontSize: 36,
    letterSpacing: 0,
    lineHeight: 44,
  },
  headlineLarge: {
    fontFamily: 'Mulish-Medium',
    fontWeight: '400',
    fontSize: 32,
    letterSpacing: 0,
    lineHeight: 40,
  },
  headlineMedium: {
    fontFamily: 'Mulish-Medium',
    fontWeight: '400',
    fontSize: 28,
    letterSpacing: 0,
    lineHeight: 36,
  },
  headlineSmall: {
    fontFamily: 'Mulish-Bold',
    fontWeight: '400',
    fontSize: 18,
    letterSpacing: 0,
    lineHeight: 22,
  },
  titleLarge: {
    fontFamily: 'Mulish-Bold',
    fontWeight: '400',
    fontSize: 22,
    letterSpacing: 0,
    lineHeight: 20,
  },
  titleMedium: {
    fontFamily: 'Mulish-Bold',
    fontWeight: '400',
    fontSize: 16,
    lineHeight: 15,
    letterSpacing: 0,
  },
  titleSmall: {
    fontFamily: 'Mulish-Medium',
    fontWeight: '400',
    fontSize: 14,
    letterSpacing: 0,
    lineHeight: 20,
  },
  bodyLarge: {
    fontFamily: 'Mulish-SemiBold',
    fontSize: 14,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodyMedium: {
    fontFamily: 'Mulish-Medium',
    fontWeight: '400',
    fontSize: 14,
    letterSpacing: 0,
    lineHeight: 20,
  },
  bodySmall: {
    fontFamily: 'Mulish-Medium',
    fontWeight: '400',
    fontSize: 12,
    letterSpacing: 0,
    lineHeight: 16,
  },
  labelLarge: {
    fontFamily: 'Mulish-Bold',
    fontSize: 15,
    lineHeight: 20,
    letterSpacing: 0,
  },
  labelMedium: {
    fontFamily: 'Mulish-Medium',
    fontSize: 12,
    letterSpacing: 0,
    lineHeight: 16,
  },
  labelSmall: {
    fontFamily: 'Mulish-Medium',
    fontSize: 11,
    letterSpacing: 0,
    lineHeight: 16,
  },
} as const;

const fonts = configureFonts({ config: fontConfig, isV3: true });

export const LightTheme = {
  ...MD3LightTheme,
  roundness: 6,
  fonts,
  colors: Colors.light,
};

export const DarkTheme = {
  ...MD3DarkTheme,
  roundness: 6,
  fonts,
  colors: Colors.dark,
};
