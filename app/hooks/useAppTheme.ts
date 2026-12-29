
import { useTheme } from 'react-native-paper';
import { CustomTheme } from '@app/types';

export const useAppTheme = () => useTheme<CustomTheme>();