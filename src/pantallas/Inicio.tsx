import { useEffect, useState } from "react";
import { Link } from "react-router";
import Flap, { marcarGiro, tocaGirar } from "../componentes/Flap";
import { useDatos } from "../datos";
import { AGENTE, diasDesde, fecha, horaTablero, LamparaDecision, LamparaEstado, ESTADO, millones } from "../formato";

const dos = (n: number) => String(n).padStart(2, "0");

export default function Inicio() {
  const d = useDatos();
  const [gira] = useState(tocaGirar);
  useEffect(marcarGiro, []);
  const dias = (iso: string) => diasDesde(d.corte_datos, iso);

  const vigentes = d.oportunidades
    .filter((o) => o.estado !== "EXCLUIDO")
    .sort((a, b) => a.cierre.localeCompare(b.cierre));
  const sinDecidir = vigentes.filter((o) => !o.decision);
  const proximos = vigentes.filter((o) => dias(o.cierre) <= 3).length;
  const analizados = d.oportunidades.filter((o) => o.analizado).length;
  const descartadas = d.oportunidades.length - vigentes.length;

  return (
    <>
      <section className="tablero oscuro" aria-labelledby="t-cierres">
        <div className="tablero-cab">
          <div>
            <h1 id="t-cierres">Próximos cierres</h1>
            <p>Ordenados por hora de cierre. Los días se cuentan desde el corte de los datos.</p>
          </div>
          <div className="lecturas">
            <Link className="lectura" to="/oportunidades">
              <Flap texto={dos(vigentes.length)} gira={gira} />
              <span className="t">Vigentes</span>
            </Link>
            <Link className="lectura" to="/oportunidades">
              <Flap texto={dos(sinDecidir.length)} tono={sinDecidir.length ? "ambar" : ""} gira={gira} />
              <span className="t">Esperan decisión</span>
            </Link>
            <div className="lectura">
              <Flap texto={dos(proximos)} tono={proximos ? "rojo" : ""} gira={gira} />
              <span className="t">Cierran en 3 días o menos</span>
            </div>
            <Link className="lectura" to="/analisis">
              <Flap texto={dos(analizados)} gira={gira} />
              <span className="t">Pliegos analizados</span>
            </Link>
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table className="salidas">
            <thead>
              <tr>
                <th>Cierre</th>
                <th>Proceso</th>
                <th className="ent">Entidad</th>
                <th className="val">Valor</th>
                <th>Estado</th>
                <th>Faltan</th>
              </tr>
            </thead>
            <tbody>
              {vigentes.map((o, fila) => {
                const n = dias(o.cierre);
                const tono = n <= 1 ? "rojo" : n <= 3 ? "ambar" : "";
                const h = horaTablero(o.cierre);
                return (
                  <tr key={o.id} className={tono}>
                    <td className="hora">
                      <Flap texto={`${h.dia} ${h.hora}`} tono={tono} gira={gira} fila={fila} />
                      {!o.cierre_confirmado && <div className="peq" style={{ color: "var(--ambar)", marginTop: 4 }}>Sin confirmar</div>}
                    </td>
                    <td className="proc">
                      <Link to={`/expediente/${o.id}`}>{o.numero}</Link>
                    </td>
                    <td className="ent">{o.entidad}</td>
                    <td className="val">{millones(o.valor)}</td>
                    <td className="est">{o.decision ? <LamparaDecision valor={o.decision} /> : <LamparaEstado mapa={ESTADO} valor={o.estado} />}</td>
                    <td className="faltan" style={{ color: tono === "rojo" ? "#ff6a5c" : tono === "ambar" ? "var(--ambar)" : "var(--acero)" }}>
                      {n <= 0 ? "Hoy" : n === 1 ? "Mañana" : `${n} días`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="tablero-pie">
          <span>{descartadas} procesos descartados por los filtros comerciales.</span>
          <Link to="/oportunidades">Ver todas las oportunidades</Link>
        </div>
      </section>

      <div className="rejilla r2-1">
        <section className="hoja" aria-labelledby="t-decision">
          <div className="hoja-cab">
            <h2 id="t-decision">Esperan decisión</h2>
            <span className="peq">Se deciden por Telegram</span>
          </div>
          {sinDecidir.length === 0 ? (
            <p className="peq">No hay procesos vigentes sin decisión.</p>
          ) : (
            <ul className="lista">
              {sinDecidir.map((o) => (
                <li key={o.id}>
                  <span className="cuando">{fecha(o.cierre)}</span>
                  <span className="que">
                    <Link to={`/expediente/${o.id}`}><b>{o.numero}</b></Link> · {o.entidad}
                    <div className="peq">{o.motivo} · {millones(o.valor)}</div>
                  </span>
                  <LamparaEstado mapa={ESTADO} valor={o.estado} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="hoja" aria-labelledby="t-agentes">
          <div className="hoja-cab">
            <h2 id="t-agentes">Agentes</h2>
            <Link className="peq" to="/sistema">Sistema</Link>
          </div>
          <ul className="lista">
            {d.agentes.map((a) => (
              <li key={a.nombre} style={{ alignItems: "flex-start" }}>
                <span className="que">
                  <b>{a.nombre}</b>
                  <div className="peq">{a.detalle}</div>
                  <div className="peq">Última corrida correcta: {fecha(a.ultima_correcta)}</div>
                </span>
                <LamparaEstado mapa={AGENTE} valor={a.estado} />
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section className="hoja" aria-labelledby="t-errores">
        <h2 id="t-errores">Errores y bloqueos recientes</h2>
        {d.errores.length === 0 ? (
          <p className="peq">Ningún agente reportó errores en la última corrida.</p>
        ) : (
          <ul className="lista">
            {d.errores.map((e) => (
              <li key={e.fecha + e.agente}>
                <span className="cuando">{fecha(e.fecha)}</span>
                <span className="que"><b>{e.agente}:</b> {e.texto}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}
