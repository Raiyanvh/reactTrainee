import { createContext, useEffect, useState } from "react"

export const ThemeContext = createContext(null);

function ThemeProvider({children}) {
    const [theme, setTheme] = useState(() => localStorage.getItem("themeBackground") ?? "light");

    useEffect(() => {
        localStorage.setItem("themeBackground", theme);
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    function themeToggle(){
        setTheme((current) => current === "light" ? "dark" : "light");
    }

  return (
    <ThemeContext.Provider value={{theme, themeToggle}}>
        {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider