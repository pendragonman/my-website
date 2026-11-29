import { useEffect, useState } from "react";
import { flushSync } from "react-dom";

const THEME_COLORS = { light: "#ffffff", dark: "#0e1416" };
const darkQuery = () => window.matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// The theme in effect: the visitor's saved choice (set on <html> by the
// script in index.html), otherwise the device setting.
function currentTheme() {
  const chosen = document.documentElement.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return darkQuery().matches ? "dark" : "light";
}

// A soft burst of light from the toggle: bright white-gold when switching to
// light, a teal glow when switching to dark. Removes itself when done.
function glowBurst(theme) {
  const glow = document.createElement("div");
  glow.className = `theme-glow theme-glow-${theme}`;
  glow.setAttribute("aria-hidden", "true");
  glow.addEventListener("animationend", () => glow.remove(), { once: true });
  document.body.appendChild(glow);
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

  const apply = (next) => {
    const root = document.documentElement;
    root.dataset.theme = next;
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((m) => (m.content = THEME_COLORS[next]));
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage blocked (private mode etc.): the choice lasts for this visit.
    }
    flushSync(() => setTheme(next));
  };

  // `origin` is the toggle button: the new theme spreads out from it.
  const toggleTheme = (origin) => {
    const next = theme === "dark" ? "light" : "dark";

    if (reducedMotion()) {
      apply(next);
      return;
    }

    const root = document.documentElement;
    const rect = origin?.getBoundingClientRect?.();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : 0;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );
    root.style.setProperty("--tx", `${x}px`);
    root.style.setProperty("--ty", `${y}px`);
    root.style.setProperty("--tr", `${radius}px`);

    if (origin) {
      origin.classList.remove("theme-toggle-pulse");
      void origin.offsetWidth; // restart the pulse if clicked again quickly
      origin.classList.add("theme-toggle-pulse");
    }

    if (document.startViewTransition) {
      // Circular reveal of the new theme, with the glow on top.
      document.startViewTransition(() => {
        apply(next);
        glowBurst(next);
      });
    } else {
      // No View Transitions (older browsers): glow, then switch under it.
      glowBurst(next);
      setTimeout(() => apply(next), 120);
    }
  };

  return [theme, toggleTheme];
}

export default useTheme;
