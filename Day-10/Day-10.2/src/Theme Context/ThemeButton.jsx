import './ThemeContext.css'
import { useTheme } from './hooks/useTheme';

function ThemeButton() {
  const {theme, themeToggle} = useTheme();
  return (
    <div>
        <button onClick={themeToggle}>{theme === "light" ? "Dark 🌙" : "Light ☀️"}</button>
    </div>
  )
}

export default ThemeButton