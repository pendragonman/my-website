import { useEffect, useState } from "react";

const THEME_COLORS = { light: "#ffffff", dark: "#0e1416" };
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

// The theme in effect: the visitor's saved choice (set on <html> by the
// script in index.html), otherwise the device setting.
function currentTheme() {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return darkQuery().matches ? "dark" : "light";
}

function useTheme() {
  const [theme, setTheme] = useState(currentTheme);

  // Until the visitor picks a theme, follow device changes live.
  useEffect(() => {
    const mq = darkQuery();
    const onChange = () => {
      if (!document.documentElement.dataset.theme) setTheme(currentTheme());
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((m) => (m.content = THEME_COLORS[next]));
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked (private mode etc.): the choice lasts for this visit.
    }
    setTheme(next);
  };

  return [theme, toggleTheme];
}

export default useTheme;
