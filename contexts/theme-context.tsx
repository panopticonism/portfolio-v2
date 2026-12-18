import React, { createContext, useCallback, useContext, useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

const ThemeContext = createContext<{
    theme: Theme;
    setTheme: (theme: Theme) => void;
}>({
    theme: "dark",
    setTheme: () => { },
});

const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};

const currentTheme = (): Theme =>
    document.documentElement.classList.contains("theme-light") ? "light" : "dark";

// The theme class on <html> is the source of truth. pages/_document.tsx sets it
// before first paint; this provider reads it, updates it and saves the choice.
export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const theme = useSyncExternalStore<Theme>(subscribe, currentTheme, () => "dark");

    const setTheme = useCallback((next: Theme) => {
        const root = document.documentElement;
        root.classList.remove("theme-light", "theme-dark");
        root.classList.add(`theme-${next}`);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
            // Storage can be unavailable (private mode); the theme still applies.
        }
        listeners.forEach((listener) => listener());
    }, []);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useThemeContext() {
    return useContext(ThemeContext);
}
