import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "dark" ? "Switch to the Paper (light) theme" : "Switch to the Night (dark) theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="ix-btn ix-btn--secondary ix-btn--sm"
      style={{ width: 32, padding: 0, justifyContent: "center" }}
      aria-label={label}
      title={label}
      data-testid="button-theme-toggle"
    >
      {theme === "dark" ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
    </button>
  );
}
