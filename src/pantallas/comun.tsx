import { Link, useParams } from "react-router";
import Icono from "../componentes/Icono";
import { useDatos } from "../datos";
import { fecha, LamparaDecision } from "../formato";
import type { Expediente, Oportunidad } from "../tipos";

/** Proceso y expediente de la ruta /expediente/:id o /analisis/:id. */
export function useProceso(): { o?: Oportunidad; x?: Expediente } {
  const { id } = useParams();
  const d = useDatos();
  if (!id) return {};
  return { o: d.oportunidades.find((o) => o.id === id), x: d.expedientes.find((x) => x.id === id) };
}

/** Cuando no se eligió proceso: lista de los que tienen expediente. */
export function ElegirProceso({ titulo, destino }: { titulo: string; destino: "expediente" | "analisis" }) {
  const d = useDatos();
  const con = d.oportunidades.filter((o) => d.expedientes.some((x) => x.id === o.id));
  return (
    <>
      <div className="cabeza">
        <div>
          <h1>{titulo}</h1>
          <p>Solo tienen expediente los procesos aprobados a los que ya se les bajó el pliego definitivo.</p>
        </div>
      </div>
      <section className="hoja" aria-label="Procesos con expediente">
        {con.length === 0 ? (
          <div className="vacio">
            <h3>Todavía no hay expedientes</h3>
            <p>Aparecen aquí cuando se aprueba un proceso por Telegram y el agente baja su pliego.</p>
            <Link className="boton" to="/oportunidades">Ver oportunidades</Link>
          </div>
        ) : (
          <ul className="lista">
            {con.map((o) => (
              <li key={o.id}>
                <span className="cuando">{fecha(o.cierre)}</span>
                <span className="que">
                  <Link to={`/${destino}/${o.id}`}><b>{o.numero}</b></Link> · {o.entidad}
                  <div className="peq">{o.objeto}</div>
                </span>
                <LamparaDecision valor={o.decision} />
              </li>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

export function SinExpediente({ o }: { o?: Oportunidad }) {
  return (
    <>
      <div className="cabeza">
        <div>
          <h1>{o ? o.numero : "Proceso no encontrado"}</h1>
          {o && <p>{o.entidad}</p>}
        </div>
      </div>
      <div className="aviso" role="status">
        <Icono n="alerta" />
        <span>
          {o
            ? "Este proceso todavía no tiene expediente: solo se baja y se analiza el pliego de los procesos aprobados."
            : "No hay ningún proceso con esa identificación en los datos actuales."}
        </span>
      </div>
      <Link className="boton" to="/oportunidades"><Icono n="volver" tam={16} /> Volver a oportunidades</Link>
    </>
  );
}
