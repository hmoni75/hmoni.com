import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@/styles/bootstrap.css";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/effect-fade";
import "@/styles/nice-select.css";
import "@/styles/spacing.css";
import "@/styles/main.css";
import App from "@/App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);

