import { createContext, useContext, useEffect, useState } from "react";

/** Night (dark) is the Index's default; Paper (light) is the reader's choice. */
type Theme = "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Only an explicit Paper choice leaves Night; old seasonal values fall back to Night.
    if (typeof window !== "undefined" && localStorage.getItem("theme") === "light") return "light";
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("christmas", "easter", "summer");
    root.classList.toggle("dark", theme === "dark");
    root.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
