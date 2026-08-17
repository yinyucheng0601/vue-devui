import { devuiLightTheme, Theme } from '../../theme';
import { createPtoMappedThemeData } from './pto-theme-map';

export const ptoLightTheme: Theme = new Theme({
  id: 'pto-light-theme',
  name: 'PTO Light',
  cnName: 'PTO 浅色主题',
  data: {
    ...devuiLightTheme.data,
    ...createPtoMappedThemeData('light'),
  },
  extends: 'devui-light-theme',
  isDark: false,
});
