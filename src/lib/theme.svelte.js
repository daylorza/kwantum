import { browser } from "$app/environment";

export const THEME_STORAGE_KEY = "kwantum-theme";

export const THEMES = [
  { id: "light", label: "Light", note: "Warm Sunset" },
  { id: "dark", label: "Dark", note: "Midnight Glass" },
  { id: "original", label: "Original", note: "Classic Kwantum" },
];

const VALID_THEMES = new Set(THEMES.map((t) => t.id));

const META_COLORS = {
  light: { colorScheme: "light", themeColor: "#fffcfa" },
  dark: { colorScheme: "dark", themeColor: "#0c0b0e" },
  original: { colorScheme: "dark", themeColor: "#000000" },
};

function readInitialTheme() {
  if (!browser) return "light";
  const fromDom = document.documentElement.dataset.theme;
  if (fromDom && VALID_THEMES.has(fromDom)) return fromDom;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored && VALID_THEMES.has(stored)) return stored;
  } catch {
    // ignore storage access errors in private contexts
  }
  return "light";
}

function applyThemeToDom(theme) {
  if (!browser) return;
  document.documentElement.dataset.theme = theme;
  const meta = META_COLORS[theme] ?? META_COLORS.light;
  const schemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (schemeMeta) schemeMeta.setAttribute("content", meta.colorScheme);
  const colorMeta = document.querySelector('meta[name="theme-color"]');
  if (colorMeta) colorMeta.setAttribute("content", meta.themeColor);
}

class ThemeController {
  current = $state(readInitialTheme());

  constructor() {
    if (browser) {
      applyThemeToDom(this.current);
      window.addEventListener("storage", (e) => {
        if (e.key === THEME_STORAGE_KEY && e.newValue && VALID_THEMES.has(e.newValue)) {
          this.current = e.newValue;
          applyThemeToDom(e.newValue);
        }
      });
    }
  }

  set(next) {
    if (!VALID_THEMES.has(next)) return;
    this.current = next;
    applyThemeToDom(next);
    if (browser) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
    }
  }
}

export const themeState = new ThemeController();
