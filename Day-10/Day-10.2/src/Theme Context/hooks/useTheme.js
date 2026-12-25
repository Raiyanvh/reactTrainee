import { useContext } from "react"
import { ThemeContext } from "../Context/ThemeProvider";

export function useTheme() {
    const context = useContext(ThemeContext);

    if(context === null){
        throw new Error(`useTheme inside ThemeProvider show Error`);
    }

  return context;
}
