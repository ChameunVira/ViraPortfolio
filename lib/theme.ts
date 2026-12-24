export const THEME_STORAGE_KEY = 'portfolio-theme';

/** Runs before first paint to apply the saved theme and avoid a flash. */
export const THEME_INIT_SCRIPT = `try { const saved = localStorage.getItem('${THEME_STORAGE_KEY}') || 'light'; const dark = saved === 'dark' || (saved === 'system' && matchMedia('(prefers-color-scheme: dark)').matches); document.documentElement.dataset.theme = dark ? 'dark' : 'light'; } catch {}`;
