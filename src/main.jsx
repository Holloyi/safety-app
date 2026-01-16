import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// 注意：这里不需要手动引入 CSS，因为我们通过 index.html 的 CDN 处理 Tailwind
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
