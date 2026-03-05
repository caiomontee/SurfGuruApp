import React, { createContext, useState, useContext } from 'react';
import { COLORS } from './colors';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);

  // Definição cores modo Dark
  const theme = {
    ...COLORS,
    background: isDark ? '#121212' : COLORS.background,
    card: isDark ? '#1E1E1E' : COLORS.card,
    text: isDark ? '#FFFFFF' : COLORS.textDark,
    border: isDark ? '#334155' : COLORS.border,
  };

  return (
    <ThemeContext.Provider value={{ theme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
