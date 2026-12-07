import { THEMES, DEFAULT_THEME } from "./config/themes.js";

const STORAGE_KEY = "theme";
const root = document.documentElement;

export const currentTheme = () => root.dataset.theme || DEFAULT_THEME;

export const setTheme = (name) => {
  root.dataset.theme = name;
  try {
    localStorage.setItem(STORAGE_KEY, name);
  } catch (_) {
    /* storage unavailable; theme just won't persist */
  }
};

export const restoreTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (THEMES.includes(saved)) root.dataset.theme = saved;
  } catch (_) {
    /* storage unavailable */
  }
};
