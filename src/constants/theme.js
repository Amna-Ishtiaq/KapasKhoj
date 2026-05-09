import { DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#2E7D32', // Green for agriculture/cotton
    secondary: '#8D6E63', // Brown for soil
    accent: '#F9A825', // Yellow for cotton flower
    background: '#F5F5DC', // Light cream
    surface: '#FFFFFF',
    text: '#333333',
    error: '#B00020',
    success: '#388E3C',
    warning: '#FBC02D',
    info: '#1976D2',
    disabled: '#9E9E9E',
    placeholder: '#757575',
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },
  roundness: 12,
};
