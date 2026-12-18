import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router";
import Flap from "./componentes/Flap";
import Icono, { type NombreIcono } from "./componentes/Icono";
import { useDatos } from "./datos";
import { horaTablero, Lampara } from "./formato";
import Inicio from "./pantallas/Inicio";
import Oportunidades from "./pantallas/Oportunidades";
import Expediente from "./pantallas/Expediente";
import Analisis from "./pantallas/Analisis";
import Carpeta from "./pantallas/Carpeta";
import Historial from "./pantallas/Historial";
import Sistema from "./pantallas/Sistema";

const MENU: [string, NombreIcono, string][] = [
  ["/", "inicio", "Inicio"],
  ["/oportunidades", "oportunidades", "Oportunidades"],
  ["/expediente", "expediente", "Expediente"],
  ["/analisis", "analisis", "Jurídico y técnico"],
  ["/carpeta", "carpeta", "Carpeta SUNAI"],
  ["/historial", "historial", "Historial"],
  ["/sistema", "sistema", "Sistema"],
];

// Más de un día sin datos nuevos: se avisa en vez de mostrarlos como actuales.
const HORAS_VIEJOS = 24;

// Lo pone el workflow de GitHub Pages. En local no aparece.
const VISTA_PREVIA = import.meta.env.VITE_VISTA_PREVIA as string | undefined;

function Marca() {
  return (
    <Link className="marca" to="/">
      <b>SUNAI</b>
      <span>Licitaciones</span>
    </Link>
  );
}

export default function App() {
  const d = useDatos();
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { pathname } = useLocation();
  const principal = useRef<HTMLElement>(null);
  const primeraRuta = useRef(true);

  useEffect(() => {
    setMenuAbierto(false);
    window.scrollTo(0, 0);
    // Al cambiar de pantalla, el foco va al contenido (lectores de pantalla y teclado).
    if (primeraRuta.current) primeraRuta.current = false;
    else principal.current?.focus({ preventScroll: true });
  }, [pathname]);

  useEffect(() => {
    if (!menuAbierto) return;
    const cerrar = (e: KeyboardEvent) => e.key === "Escape" && setMenuAbierto(false);
    window.addEventListener("keydown", cerrar);
    return () => window.removeEventListener("keydown", cerrar);
  }, [menuAbierto]);

  const conProblemas = d.agentes.filter((a) => a.estado === "bloqueado" || a.estado === "sin_senal").length;
  const horas = (Date.now() - new Date(d.corte_datos).getTime()) / 36e5;
  const corte = horaTablero(d.corte_datos);

  return (
    <>
      <a className="saltar" href="#contenido" onClick={(e) => { e.preventDefault(); principal.current?.focus(); }}>
        Saltar al contenido
      </a>
      <div className="marco">
        <aside className={`riel ${menuAbierto ? "abierto" : ""}`} id="menu" aria-label="Secciones">
          <Marca />
          <nav className="navegacion">
            {MENU.map(([ruta, icono, texto]) => (
              <NavLink key={ruta} to={ruta} end={ruta === "/"} className={({ isActive }) => (isActive ? "activo" : "")}>
                <Icono n={icono} />
                {texto}
              </NavLink>
            ))}
          </nav>
          <div className="riel-pie">
            <b>Solo consulta</b>
            Las decisiones se toman por Telegram y aparecen aquí con la siguiente corrida.
          </div>
        </aside>
        <div className={`velo ${menuAbierto ? "abierto" : ""}`} onClick={() => setMenuAbierto(false)} aria-hidden="true" />

        <div className="columna">
          <header className="barra">
            <button
              className="menu-btn"
              aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={menuAbierto}
              aria-controls="menu"
              onClick={() => setMenuAbierto(!menuAbierto)}
            >
              <Icono n={menuAbierto ? "cerrar" : "menu"} tam={22} />
            </button>
            <Marca />
            <div className="reloj" title="Fecha y hora de los datos que se muestran">
              <span className="rotulo">Datos con corte</span>
              <Flap texto={`${corte.dia} ${corte.hora}`} />
            </div>
            <div
              className="servicio oscuro"
              role="status"
              aria-label={conProblemas ? `${conProblemas} agentes con problemas` : "Servicio normal"}
            >
              <span aria-hidden="true">
                <Lampara tono={conProblemas ? "rojo" : "verde"}>
                  <span className="texto">{conProblemas ? `${conProblemas} agentes con problemas` : "Servicio normal"}</span>
                </Lampara>
              </span>
            </div>
          </header>

          <main id="contenido" ref={principal} tabIndex={-1}>
            <div className="vista" key={pathname}>
              {VISTA_PREVIA && (
                <div className="aviso" role="note">
                  <Icono n="alerta" />
                  <span>{VISTA_PREVIA}</span>
                </div>
              )}
              {horas > HORAS_VIEJOS && (
                <div className="aviso rojo" role="alert">
                  <Icono n="alerta" />
                  <span>
                    Estos datos tienen {Math.floor(horas)} horas. Revisa el estado de los agentes en Sistema antes de
                    decidir.
                  </span>
                </div>
              )}
              <Routes>
                <Route index element={<Inicio />} />
                <Route path="oportunidades" element={<Oportunidades />} />
                <Route path="expediente/:id?" element={<Expediente />} />
                <Route path="analisis/:id?" element={<Analisis />} />
                <Route path="carpeta" element={<Carpeta />} />
                <Route path="historial" element={<Historial />} />
                <Route path="sistema" element={<Sistema />} />
                <Route path="*" element={<Inicio />} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
