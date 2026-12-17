import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router";
import App from "./App";
import { ProveedorDatos } from "./datos";
import "./estilos.css";

// HashRouter: las rutas van después del "#", así sirve en cualquier hosting estático
// sin configurar reescrituras de URL.
createRoot(document.getElementById("raiz")!).render(
  <StrictMode>
    <HashRouter>
      <ProveedorDatos>
        <App />
      </ProveedorDatos>
    </HashRouter>
  </StrictMode>,
);
