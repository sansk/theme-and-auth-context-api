import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

import "./ThemeToggle.css";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <>
      <label className="toggle-switch">
        <input
          type="checkbox"
          checked={theme === "dark"}
          onChange={toggleTheme}
          className="toggle-switch-checkbox"
        />
        <span className="toggle-switch-slider">
          {/* {theme === "light" ? "🌞" : "🌜"} */}
        </span>
      </label>
    </>
  );
};

export default ThemeToggle;
