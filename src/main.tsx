import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import { About } from "./About";
import { MissionForm } from "./MissionForm";
import { FinalForm } from "./FinalForm";
import {Provider } from "./components/ui/provider";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <Provider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/about" element={<About />} />
          <Route path="/mission" element={<MissionForm />} />
          <Route path="/final" element={<FinalForm />} />
        </Routes>
      </BrowserRouter>
    </Provider>
  </React.StrictMode>
);
