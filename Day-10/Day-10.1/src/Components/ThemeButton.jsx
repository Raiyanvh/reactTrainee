import { useTheme } from "../hooks/useTheme";

function ThemeButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div>
        <button onClick={toggleTheme}>
            Switch to {theme === "light" ? "🌙" : "☀️"} mode
        </button>
    </div>
  )
}

export default ThemeButton
