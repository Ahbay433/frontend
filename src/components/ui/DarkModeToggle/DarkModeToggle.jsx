import {
  useEffect,
  useState
} from "react";

import "./DarkModeToggle.css";

function DarkModeToggle() {

  const [darkMode, setDarkMode] =
    useState(() => {

      return localStorage.getItem(
        "theme"
      ) === "dark";

    });

  useEffect(() => {

    if (darkMode) {

      document.body.classList.add(
        "dark-mode"
      );

      localStorage.setItem(
        "theme",
        "dark"
      );

    } else {

      document.body.classList.remove(
        "dark-mode"
      );

      localStorage.setItem(
        "theme",
        "light"
      );

    }

  }, [darkMode]);

  return (
    <button
      className="dark-toggle"
      onClick={() =>
        setDarkMode(!darkMode)
      }
    >

      {
        darkMode
          ? "🌞 Light"
          : "🌙 Dark"
      }

    </button>
  );
}

export default DarkModeToggle;