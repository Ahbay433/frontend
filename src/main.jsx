import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import { LanguageProvider } from "./context/LanguageContext";
import { BookmarkProvider } from "./context/BookmarkContext.jsx";
import "./styles/global.css";
import "./styles/variables.css";
import "./styles/animations.css";
import "./styles/responsive.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <LanguageProvider>
      <BookmarkProvider>
        <App />
      </BookmarkProvider>
    </LanguageProvider>
  </React.StrictMode>
);