import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router";
import Icono from "../componentes/Icono";
import { useDatos } from "../datos";
import { Celda, EnlacePendiente, ESTADO, fecha, LamparaDecision, LamparaEstado, millones } from "../formato";
import type { EstadoOportunidad } from "../tipos";

type Pestana = EstadoOportunidad | "TODOS";

const PESTANAS: [Pestana, string][] = [
  ["ADMISIBLE", "Admitidos por filtros"],
  ["PENDIENTE", "Por verificar"],
  ["EXCLUIDO", "Descartados"],
  ["TODOS", "Todos"],
];

const RANGOS: Record<string, [number, number]> = {
  "Hasta 100 M": [0, 100e6],
  "100 a 500 M": [100e6, 500e6],
  "500 a 2.000 M": [500e6, 2000e6],
};

const VACIO = { texto: "", entidad: "", modalidad: "", linea: "", valor: "", decision: "" };

export default function Oportunidades() {
  const d = useDatos();
  const [pestana, setPestana] = useState<Pestana>("ADMISIBLE");
  const [f, setF] = useState(VACIO);
  const cambiar = (campo: keyof typeof VACIO) => (e: { target: { value: string } }) =>
    setF({ ...f, [campo]: e.target.value });

  // Subrayado de la pestaña activa: se desliza en vez de saltar.
  const lista = useRef<HTMLDivElement>(null);
  const indicador = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const activa = lista.current?.querySelector<HTMLElement>('[aria-selected="true"]');
    if (activa && indicador.current) {
      indicador.current.style.transform = `translateX(${activa.offsetLeft}px) scaleX(${activa.offsetWidth})`;
    }
  }, [pestana]);

  const opciones = (campo: "entidad" | "modalidad" | "linea") =>
    [...new Set(d.oportunidades.map((o) => o[campo]))].sort();

  const filas = useMemo(() => {
    const t = f.texto.toLowerCase();
    return d.oportunidades
      .filter((o) => {
        if (pestana !== "TODOS" && o.estado !== pestana) return false;
        if (t && !`${o.numero} ${o.entidad} ${o.objeto}`.toLowerCase().includes(t)) return false;
        if (f.entidad && o.entidad !== f.entidad) return false;
        if (f.modalidad && o.modalidad !== f.modalidad) return false;
        if (f.linea && o.linea !== f.linea) return false;
        if (f.decision && (o.decision ?? "Sin decisión") !== f.decision) return false;
        if (f.valor) {
          const [a, b] = RANGOS[f.valor];
          if (o.valor < a || o.valor > b) return false;
        }
        return true;
      })
      .sort((a, b) => a.cierre.localeCompare(b.cierre));
  }, [d, pestana, f]);

  const cuenta = (p: Pestana) => d.oportunidades.filter((o) => p === "TODOS" || o.estado === p).length;
  const filtrosPuestos = Object.values(f).filter(Boolean).length;

  return (
    <>
      <div className="cabeza">
        <div>
          <h1>Oportunidades</h1>
          <p>Procesos que encontró el buscador. Pasar los filtros comerciales no significa estar habilitado jurídicamente.</p>
        </div>
      </div>

      <section className="hoja" aria-label="Lista de oportunidades">
        <div className="pestanas" role="tablist" ref={lista}>
          {PESTANAS.map(([clave, texto]) => (
            <button key={clave} role="tab" aria-selected={pestana === clave} onClick={() => setPestana(clave)}>
              {texto}
              <span className="n">{cuenta(clave)}</span>
            </button>
          ))}
          <span className="indicador" ref={indicador} aria-hidden="true" />
        </div>

        <div className="filtros">
          <label className="campo">
            <span className="sr">Buscar</span>
            <Icono n="buscar" tam={16} />
            <input type="search" placeholder="Buscar por número, entidad u objeto" value={f.texto} onChange={cambiar("texto")} />
          </label>
          <label>
            <span className="sr">Entidad</span>
            <select value={f.entidad} onChange={cambiar("entidad")} className={f.entidad ? "puesto" : ""}>
              <option value="">Todas las entidades</option>
              {opciones("entidad").map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
          <label>
            <span className="sr">Modalidad</span>
            <select value={f.modalidad} onChange={cambiar("modalidad")} className={f.modalidad ? "puesto" : ""}>
              <option value="">Todas las modalidades</option>
              {opciones("modalidad").map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
          <label>
            <span className="sr">Línea</span>
            <select value={f.linea} onChange={cambiar("linea")} className={f.linea ? "puesto" : ""}>
              <option value="">Todas las líneas</option>
              {opciones("linea").map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
          <label>
            <span className="sr">Valor</span>
            <select value={f.valor} onChange={cambiar("valor")} className={f.valor ? "puesto" : ""}>
              <option value="">Cualquier valor</option>
              {Object.keys(RANGOS).map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
          <label>
            <span className="sr">Decisión</span>
            <select value={f.decision} onChange={cambiar("decision")} className={f.decision ? "puesto" : ""}>
              <option value="">Cualquier decisión</option>
              {["Sin decisión", "Aprobado", "Observado", "Descartado"].map((v) => <option key={v}>{v}</option>)}
            </select>
          </label>
        </div>

        <div className="resumen-filtro" aria-live="polite">
          <span className="peq">
            {filas.length} {filas.length === 1 ? "proceso" : "procesos"}
            {filtrosPuestos > 0 && ` con ${filtrosPuestos} ${filtrosPuestos === 1 ? "filtro" : "filtros"}`}
          </span>
          {filtrosPuestos > 0 && (
            <button className="enlace-boton" onClick={() => setF(VACIO)}>Quitar filtros</button>
          )}
        </div>

        {filas.length === 0 ? (
          <div className="vacio">
            <h3>Ningún proceso coincide</h3>
            <p>
              {filtrosPuestos > 0
                ? "Prueba con menos filtros o busca en la pestaña Todos."
                : "El buscador no dejó procesos en este grupo en la última corrida."}
            </p>
            {filtrosPuestos > 0 && <button className="boton" onClick={() => setF(VACIO)}>Quitar filtros</button>}
          </div>
        ) : (
          <div className="tabla-caja">
            <table className="datos fichas">
              <thead>
                <tr>
                  <th>Número</th><th>Entidad</th><th>Objeto</th><th>Modalidad</th><th className="num">Valor</th>
                  <th>Cierre</th><th>Estado</th><th>Decisión</th><th><span className="sr">Enlaces</span></th>
                </tr>
              </thead>
              <tbody>
                {filas.map((o) => (
                  <tr key={o.id}>
                    <Celda t="Número" className="ref">
                      <Link to={`/expediente/${o.id}`}>{o.numero}</Link>
                      <div className="codigo">{o.id}</div>
                    </Celda>
                    <Celda t="Entidad">{o.entidad}</Celda>
                    <Celda t="Objeto" className="objeto">{o.objeto}</Celda>
                    <Celda t="Modalidad">
                      {o.modalidad}
                      <div className="peq">{o.linea}</div>
                    </Celda>
                    <Celda t="Valor" className="num">{millones(o.valor)}</Celda>
                    <Celda t="Cierre">
                      {fecha(o.cierre)}
                      {!o.cierre_confirmado && <div className="peq">Sin confirmar</div>}
                    </Celda>
                    <Celda t="Estado">
                      <LamparaEstado mapa={ESTADO} valor={o.estado} />
                      <div className="peq" style={{ marginTop: 4 }}>{o.motivo}</div>
                    </Celda>
                    <Celda t="Decisión">
                      <LamparaDecision valor={o.decision} />
                      <div className="peq" style={{ marginTop: 4 }}>Prioridad {o.prioridad.toLowerCase()}</div>
                    </Celda>
                    <Celda t="Enlaces">
                      <EnlacePendiente title="Abre la ficha en SECOP">SECOP</EnlacePendiente>
                      <div><Link to={`/expediente/${o.id}`}>Expediente</Link></div>
                    </Celda>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}
