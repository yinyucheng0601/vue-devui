import { devuiDarkTheme, Theme } from '../../theme';
import { createPtoMappedThemeData } from './pto-theme-map';

export const ptoDarkTheme: Theme = new Theme({
  id: 'pto-dark-theme',
  name: 'PTO Dark',
  cnName: 'PTO 深色主题',
  data: {
    ...devuiDarkTheme.data,
    ...createPtoMappedThemeData('dark'),
  },
  extends: 'devui-dark-theme',
  isDark: true,
});
