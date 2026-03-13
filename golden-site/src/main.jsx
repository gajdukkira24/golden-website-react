import React from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx"; // <- переконайся, що файл існує з великою літерою

const root = createRoot(document.getElementById("root"));
root.render(<App />);