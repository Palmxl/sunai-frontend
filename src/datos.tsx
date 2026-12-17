import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Datos } from "./tipos";

// Los agentes publican datos.json junto al sitio; se lee al abrir la página.
// Así, al actualizar los datos no hay que recompilar la web.
const URL_DATOS = `${import.meta.env.BASE_URL}datos.json`;
export const FORMATO_ESPERADO = 1;

type Estado = { datos: Datos } | { error: string } | null;

const Contexto = createContext<Datos | null>(null);

function Cargando() {
  return (
    <div className="carga" aria-busy="true" aria-label="Cargando datos">
      <div className="tablero">
        <div className="hueso" style={{ width: 260, height: 30, marginBottom: 18 }} />
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="hueso" style={{ height: 26, margin: "10px 0", width: `${92 - i * 6}%` }} />
        ))}
      </div>
      <div className="rejilla r2">
        <div className="hoja"><div className="hueso" style={{ height: 110 }} /></div>
        <div className="hoja"><div className="hueso" style={{ height: 110 }} /></div>
      </div>
    </div>
  );
}

function Fallo({ error }: { error: string }) {
  return (
    <div className="fallo" role="alert">
      <div className="tablero">
        <div className="tablero-cab"><h1>Sin datos</h1></div>
        <p>
          No se pudo leer <code>datos.json</code> ({error}). Para no mostrar información equivocada, la página no
          muestra nada.
        </p>
        <p>Recarga la página. Si sigue igual, revisa que los agentes hayan publicado los datos de la última corrida.</p>
      </div>
    </div>
  );
}

export function ProveedorDatos({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<Estado>(null);

  useEffect(() => {
    fetch(URL_DATOS, { cache: "no-store" })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json() as Promise<Datos>;
      })
      .then((datos) => {
        if (datos.version_formato !== FORMATO_ESPERADO) {
          throw new Error(`formato ${datos.version_formato}, se esperaba ${FORMATO_ESPERADO}`);
        }
        setEstado({ datos });
      })
      .catch((e: Error) => setEstado({ error: e.message }));
  }, []);

  if (!estado) return <Cargando />;
  if ("error" in estado) return <Fallo error={estado.error} />;
  return <Contexto.Provider value={estado.datos}>{children}</Contexto.Provider>;
}

export function useDatos(): Datos {
  const d = useContext(Contexto);
  if (!d) throw new Error("useDatos fuera de ProveedorDatos");
  return d;
}
