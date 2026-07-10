import { useTheme as useThemeCtx } from "@/layouts/ThemeProvider";

export function useTheme() {
  return useThemeCtx();
}
