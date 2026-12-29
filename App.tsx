import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { Provider as ApplicationProvider } from 'react-native-paper';
import { StatusBar, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AppTheme } from '@app/constants';
import { persistor, store, useAppDispatch, useAppSelector } from '@app/store';
import { DarkTheme, LightTheme } from '@app/assets/theme/theme';
import { PersistGate } from 'redux-persist/integration/react';
import { AutocompleteDropdownContextProvider } from 'react-native-autocomplete-dropdown';
import { setIsNetworkInfo } from '@app/store';
import { AppNavigator } from '@app/navigators/AppNavigation';
import { globalStyles } from '@app/assets/css';


const App = () => {
  const appTheme = useAppSelector(state => state.appconfig.appTheme);
  const theme = appTheme == AppTheme.Light ? LightTheme : DarkTheme;
  const dispatch = useAppDispatch();

  // useEffect(() => {
  //   const init = async () => {};

  //   init().finally(async () => {
  //     BootSplash.hide({ fade: true });
  //   });
  // }, []);

  // useEffect(() => {
  //   const unsubscribe = NetInfo.addEventListener(async (state: any) => {
  //     dispatch(
  //       setIsNetworkInfo({
  //         isNetworkConnected: state.isConnected,
  //         ipAddress: state.details.ipAddress,
  //       }),
  //     );
  //   });

  //   return () => {
  //     unsubscribe();
  //   };
  // }, [dispatch]);

  return (
    <>
      <ApplicationProvider theme={theme}>
        <SafeAreaProvider>
        <SafeAreaView
              edges={['top', 'bottom']}
              style={[globalStyles.flex1, { backgroundColor: theme.colors.elevation.level1 }]}
            >
              <StatusBar barStyle={appTheme === AppTheme.Light ? 'dark-content' : 'light-content'} />
              <View style={[globalStyles.flex1, { backgroundColor: theme.colors.background }]}>
                <AppNavigator />
              </View>
            </SafeAreaView>
        </SafeAreaProvider>
      </ApplicationProvider>
    </>
  );
};

const AppWrapper = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <AutocompleteDropdownContextProvider>
          <App />
        </AutocompleteDropdownContextProvider>
      </PersistGate>
    </Provider>
  );
};

export default AppWrapper;
