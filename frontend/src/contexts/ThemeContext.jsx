import { createContext, useContext, useState, useMemo, useEffect } from "react";
import { ThemeProvider as MuiThemeProvider, createTheme } from "@mui/material/styles";

const ThemeModeContext = createContext(null);

const DARK_COLORS = {
  pageBg: "#121212",
  surfaceBg: "#1E1E1E",
  cardBg: "#2B2B2B",
  cardAltBg: "#2D2D2D",
  sidebarBg: "#1E1E1E",
  textPrimary: "#FFFFFF",
  textSecondary: "#9CA3AF",
  textMuted: "#808080",
  border: "#3A3A3A",
  hoverBg: "#333333",
  inputBg: "#2D2D2D",
  inputBorder: "#555555",
  iconColor: "#FFFFFF",
};

const LIGHT_COLORS = {
  pageBg: "#F3F4F6",
  surfaceBg: "#FFFFFF",
  cardBg: "#FFFFFF",
  cardAltBg: "#F9FAFB",
  sidebarBg: "#FFFFFF",
  textPrimary: "#111827",
  textSecondary: "#4B5563",
  textMuted: "#6B7280",
  border: "#E5E7EB",
  hoverBg: "#F3F4F6",
  inputBg: "#FFFFFF",
  inputBorder: "#D1D5DB",
  iconColor: "#374151",
};

export function ThemeModeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    const saved = localStorage.getItem("secureops_theme");
    return saved === "light" ? "light" : "dark";
  });

  const toggleTheme = () => {
    setMode((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      localStorage.setItem("secureops_theme", next);
      return next;
    });
  };

  const colors = mode === "dark" ? DARK_COLORS : LIGHT_COLORS;

  useEffect(() => {
    document.documentElement.style.backgroundColor = colors.pageBg;
    document.body.style.backgroundColor = colors.pageBg;
    document.documentElement.dataset.theme = mode;
  }, [mode, colors.pageBg]);

  const muiTheme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          background: {
            default: colors.pageBg,
            paper: colors.cardBg,
          },
          text: {
            primary: colors.textPrimary,
            secondary: colors.textSecondary,
          },
        },
        typography: {
          fontFamily: '"Poppins", sans-serif',
        },
      }),
    [mode, colors.pageBg, colors.cardBg, colors.textPrimary, colors.textSecondary]
  );

  const value = useMemo(
    () => ({ mode, isDark: mode === "dark", toggleTheme, colors }),
    [mode, colors]
  );

  return (
    <ThemeModeContext.Provider value={value}>
      <MuiThemeProvider theme={muiTheme}>{children}</MuiThemeProvider>
    </ThemeModeContext.Provider>
  );
}

export function useThemeMode() {
  const ctx = useContext(ThemeModeContext);
  if (!ctx) {
    return {
      mode: "dark",
      isDark: true,
      toggleTheme: () => {},
      colors: DARK_COLORS,
    };
  }
  return ctx;
}
