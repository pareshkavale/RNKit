import { AppTheme } from '@app/constants';
import { createSlice } from '@reduxjs/toolkit';

export const appConfigSlice = createSlice({
  name: 'appconfig',
  initialState: {
    appTheme: AppTheme.Light,
    darkMode: false,
    networkInfo: {
      isNetworkConnected: false,
      ipAddress: '',
    },
  },
  reducers: {
    toggleTheme: (state, { payload }) => {
      state.darkMode = payload;
    },
    setIsNetworkInfo: (state, { payload }) => {
      state.networkInfo = payload;
      return state;
    },
    setAppTheme: (state, action) => {
      state.appTheme = action.payload;
      return state;
    },
  },
});

//Action Creators
export const { toggleTheme, setIsNetworkInfo, setAppTheme } =
  appConfigSlice.actions;
