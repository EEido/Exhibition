// frontend/src/context/ThemeContext.tsx
"use client"; // This must be a Client Component

import React, { createContext, useState, useContext, useEffect, ReactNode } from "react";

type Theme = "light" | "dark"; // Define the possible theme values

// Define the shape of the theme context
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void; // Function to switch between light/dark
  setTheme: (theme: Theme) => void; // Function to set a specific theme
}

// Create the context with an initial undefined value
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode; // ReactNode allows any valid React child (elements, strings, etc.)
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  // State to hold the current theme
  const [theme, setThemeState] = useState<Theme>(() => {
    // This function runs only once on initial render to get the default theme
    if (typeof window !== "undefined") {
      // 1. Check for stored preference in localStorage
      const storedTheme = localStorage.getItem("theme");
      if (storedTheme === "light" || storedTheme === "dark") {
        return storedTheme;
      }
      // 2. If no stored preference, check system preference
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        return "dark";
      }
    }
    // 3. Default to light if no preference found or on server-side render
    return "light";
  });

  // useEffect hook to apply/remove the 'dark' class on the <html> tag
  // and persist the theme to localStorage whenever the theme state changes
  useEffect(() => {
    const root = window.document.documentElement; // Get the <html> element

    // Remove both 'light' and 'dark' to ensure only one is active
    root.classList.remove("light", "dark");

    // Add the current theme class
    root.classList.add(theme);

    // Persist the current theme to localStorage
    localStorage.setItem("theme", theme);
  }, [theme]); // Dependency array: re-run this effect when 'theme' state changes

  // Function to toggle between light and dark
  const toggleTheme = () => {
    setThemeState((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  // Function to explicitly set the theme
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>{children}</ThemeContext.Provider>;
};

// Custom hook for components to easily consume the theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
