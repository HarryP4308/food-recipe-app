import React, { createContext, useContext, useEffect, useState } from "react";
import { THEMES, loadStoredTheme, setTheme as persistTheme } from "../constants/colors";

const ThemeContext = createContext({
  themeKey: null,
  theme: THEMES.softRoseGold,
  setTheme: async (key) => {},
});

export const ThemeProvider = ({ children }) => {
  const [themeKey, setThemeKey] = useState(null);
  const [theme, setThemeState] = useState(THEMES.softRoseGold);

  useEffect(() => {
    (async () => {
      const stored = await loadStoredTheme();
      if (stored && THEMES[stored]) {
        setThemeKey(stored);
        setThemeState(THEMES[stored]);
      } else {
        setThemeKey("softRoseGold");
        setThemeState(THEMES.softRoseGold);
      }
    })();
  }, []);

  const setTheme = async (key) => {
    if (!key || !THEMES[key]) return;
    try {
      await persistTheme(key);
    } catch (e) {
      console.warn("persistTheme failed:", e);
    }
    setThemeKey(key);
    setThemeState(THEMES[key]);
  };

  return (
    <ThemeContext.Provider value={{ themeKey, theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

export default ThemeContext;
