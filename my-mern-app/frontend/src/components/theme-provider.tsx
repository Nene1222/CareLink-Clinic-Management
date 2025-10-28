'use client'

import * as React from 'react'

interface ThemeProviderProps {
  children: React.ReactNode;
  theme?: string; // Optional theme prop
}

export function ThemeProvider({ children, theme = 'light' }: ThemeProviderProps) {
  // You can implement your own theme logic here
  const [currentTheme, setCurrentTheme] = React.useState(theme);

  const toggleTheme = () => {
    setCurrentTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={currentTheme}>
      {children}
      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}
