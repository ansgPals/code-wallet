import { useThemeStore } from "@/store/themeStore";
import theme, { type CurrentTheme } from "@/styles/theme";

export const useTheme = (): CurrentTheme => {
  const { mode } = useThemeStore();
  const currentColors = theme.colors[mode];

  const customTheme: CurrentTheme = {
    ...theme,
    colors: {
      ...theme.colors,
      ...currentColors,
    },
  };

  return customTheme;
};
