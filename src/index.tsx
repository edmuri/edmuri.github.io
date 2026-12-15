import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";


import "./styles/global.css";
import App from './App';

// Entry point: mounts <App /> into <div id="root"> from index.html.
// BrowserRouter enables client-side routing (/, /experience, /projects ...).
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={process.env.PUBLIC_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

