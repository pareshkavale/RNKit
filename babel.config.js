module.exports = {
  presets: ['module:@react-native/babel-preset'],
  plugins: [
      [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@app': './app',
          '@assets': './app/assets',
          '@components': './app/components',
          '@utils': './app/utils',
        },
        extensions: ['.js', '.ts', '.tsx', '.json'],
      },
    ],
      'react-native-worklets/plugin',
    ],
};
