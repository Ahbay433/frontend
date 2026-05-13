import { useEffect, useState } from "react";

function useDarkMode() {

  const [darkMode, setDarkMode] =
    useState(false);

  useEffect(() => {

    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }

  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return {
    darkMode,
    toggleTheme
  };
}

export default useDarkMode;