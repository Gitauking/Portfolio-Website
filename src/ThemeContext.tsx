import { createContext, useContext, useState, ReactNode } from 'react';

type ThemeName = 'emerald' | 'blue' | 'purple' | 'orange';

interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  colors: {
    primary: string;
    light: string;
    button: string;
    text: string;
    pulse: string;
  };
}

const themes: Record<ThemeName, { primary: string; light: string; button: string; text: string; pulse: string }> = {
  emerald: {
    primary: 'text-emerald-400',
    light: 'text-emerald-300',
    button: 'bg-emerald-500 hover:bg-emerald-600 hover:shadow-emerald-500/50',
    text: 'text-emerald-400',
    pulse: 'bg-emerald-500',
  },
  blue: {
    primary: 'text-blue-400',
    light: 'text-blue-300',
    button: 'bg-blue-500 hover:bg-blue-600 hover:shadow-blue-500/50',
    text: 'text-blue-400',
    pulse: 'bg-blue-500',
  },
  purple: {
    primary: 'text-purple-400',
    light: 'text-purple-300',
    button: 'bg-purple-500 hover:bg-purple-600 hover:shadow-purple-500/50',
    text: 'text-purple-400',
    pulse: 'bg-purple-500',
  },
  orange: {
    primary: 'text-orange-400',
    light: 'text-orange-300',
    button: 'bg-orange-500 hover:bg-orange-600 hover:shadow-orange-500/50',
    text: 'text-orange-400',
    pulse: 'bg-orange-500',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>('emerald');

  const value: ThemeContextType = {
    theme,
    setTheme,
    colors: themes[theme],
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
