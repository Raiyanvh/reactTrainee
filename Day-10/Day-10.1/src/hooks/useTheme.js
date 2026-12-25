import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

export function useTheme(){
    const context = useContext(ThemeContext);

    if (context === null) {
    throw new Error("useTheme must be used inside <ThemeProvider>");
  }

  return context;
}