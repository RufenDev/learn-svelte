import type { Theme } from "../utils/theme-types";

export const themeHandler = () => {
  let theme = $state<Theme>(getInitialTheme());

  // Establecer el data-theme inicial
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-theme", theme);
  }

  // Sincronizar el data-theme en el elemento html cuando cambie
  $effect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
  });

  const toggleTheme = () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("theme", theme);
  };

  return {
    get theme() {
      return theme;
    },
    toggleTheme,
  };
};

const getInitialTheme = (): Theme => {
  const saved = localStorage.getItem("theme");
  if (saved === "dark" || saved === "light") {
    return saved;
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};