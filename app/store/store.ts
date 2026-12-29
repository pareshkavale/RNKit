import {combineReducers, configureStore} from '@reduxjs/toolkit';

import AsyncStorage from '@react-native-async-storage/async-storage';
import {persistReducer, persistStore} from 'redux-persist';
import { appConfigSlice } from './appConfig.slice';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';


const persistConfig: any = {
  key: 'root',
  storage: AsyncStorage,
  timeout: null,
  blacklist: ['appconfig'],
};

const appPersistConfig = {
  key: 'auth',
  storage: AsyncStorage,
  blacklist: ['deviceStatus'],
};

const reducers = combineReducers({
  appconfig: persistReducer(appPersistConfig, appConfigSlice.reducer)
});

const persistedReducer = persistReducer(persistConfig, reducers);
export const store = configureStore({
  reducer: persistedReducer,
   middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: false,
    }),
});

export default store;

export const persistor = persistStore(store); 

 // Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;

type AppDispatch = typeof store.dispatch;
type DispatchFunc = () => AppDispatch

export const useAppDispatch: DispatchFunc = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector