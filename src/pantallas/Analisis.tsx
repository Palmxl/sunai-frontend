import { Link, useParams } from "react-router";
import Flap from "../componentes/Flap";
import Icono from "../componentes/Icono";
import { Celda, EnlacePendiente, fecha, LamparaEstado, REQUISITO } from "../formato";
import type { EstadoRequisito, Requisito } from "../tipos";
import { ElegirProceso, SinExpediente, useProceso } from "./comun";

function Matriz({ id, titulo, filas }: { id: string; titulo: string; filas: Requisito[] }) {
  return (
    <section className="hoja" aria-labelledby={id}>
      <div className="hoja-cab">
        <h2 id={id}>{titulo}</h2>
        <span className="peq">{filas.length} requisitos</span>
      </div>
      <div className="tabla-caja">
        <table className="datos fichas">
          <thead>
            <tr>
              <th>Requisito</th><th>Estado</th><th>Exigencia</th><th>Dónde lo dice</th><th>Formato y firmante</th>
              <th>Evidencia de SUNAI</th><th>Explicación</th><th>Responsable y acción</th>
            </tr>
          </thead>
          <tbody>
            {filas.map((r) => (
              <tr key={r.req}>
                <Celda t="Requisito"><b>{r.req}</b></Celda>
                <Celda t="Estado"><LamparaEstado mapa={REQUISITO} valor={r.estado} /></Celda>
                <Celda t="Exigencia">{r.exigencia}</Celda>
                <Celda t="Dónde lo dice" className="donde">
                  <EnlacePendiente title="Abre el pliego en esa página">{r.pagina}</EnlacePendiente>
                  <div className="cita">“{r.cita}”</div>
                  {r.verificada ? (
                    <span className="verif si"><Icono n="check" tam={14} /> Cita verificada</span>
                  ) : (
                    <span className="verif no"><Icono n="cruz" tam={14} /> Revisar a mano</span>
                  )}
                </Celda>
                <Celda t="Formato y firmante">{r.formato}<div className="peq">{r.firmante}</div></Celda>
                <Celda t="Evidencia de SUNAI">{r.evidencia}</Celda>
                <Celda t="Explicación">{r.explicacion}</Celda>
                <Celda t="Responsable y acción">{r.responsable}<div className="peq">{r.accion}</div></Celda>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const dos = (n: number) => String(n).padStart(2, "0");

export default function Analisis() {
  const { id } = useParams();
  const { o, x } = useProceso();
  if (!id) return <ElegirProceso titulo="Jurídico y técnico" destino="analisis" />;
  if (!o || !x) return <SinExpediente o={o} />;
  const a = x.analisis;
  if (!a) {
    return (
      <>
        <div className="cabeza"><div><h1>Jurídico y técnico · {o.numero}</h1></div></div>
        <div className="aviso" role="status"><Icono n="alerta" /><span>El pliego de este proceso todavía no se ha analizado.</span></div>
        <Link className="boton" to={`/expediente/${o.id}`}><Icono n="volver" tam={16} /> Expediente</Link>
      </>
    );
  }

  const todos = [...a.juridico, ...a.tecnico];
  const n = (...estados: EstadoRequisito[]) => todos.filter((r) => estados.includes(r.estado)).length;
  const noCumple = n("NO_CUMPLE");
  const falta = n("FALTA_DOCUMENTO", "REQUIERE_ACTUALIZACION");

  return (
    <>
      <div className="cabeza">
        <div>
          <h1>Jurídico y técnico · {o.numero}</h1>
          <p>
            Pliego definitivo · {a.modelo} · {fecha(a.fecha)} · USD {a.costo_usd.toFixed(2)} · Citas verificadas{" "}
            {a.citas.verificadas} de {a.citas.total}
          </p>
        </div>
        <div className="acciones">
          <Link className="boton" to={`/expediente/${o.id}`}><Icono n="volver" tam={16} /> Expediente</Link>
        </div>
      </div>

      <div className="aviso" role="note">
        <Icono n="alerta" />
        <span>Análisis automático del pliego. No reemplaza la revisión de una persona.</span>
      </div>

      <div className="leyenda oscuro" aria-label="Resumen de requisitos">
        <div><Flap texto={dos(noCumple)} tono={noCumple ? "rojo" : ""} /><span className="t">Incumplimiento comprobado</span></div>
        <div><Flap texto={dos(falta)} tono={falta ? "ambar" : ""} /><span className="t">Falta soporte o actualizar</span></div>
        <div><Flap texto={dos(n("PENDIENTE_VERIFICACION"))} /><span className="t">Pendientes de verificar</span></div>
        <div><Flap texto={dos(n("ACREDITADO"))} /><span className="t">Acreditados</span></div>
      </div>

      <div className="rejilla r2">
        <section className="hoja" aria-labelledby="t-resumen">
          <h2 id="t-resumen">Resumen</h2>
          <p style={{ maxWidth: "70ch" }}>{a.resumen}</p>
        </section>
        <section className="hoja" aria-labelledby="t-alertas">
          <h2 id="t-alertas">Alertas</h2>
          <ul className="alertas">{a.alertas.map((t) => <li key={t}>{t}</li>)}</ul>
        </section>
      </div>

      <Matriz id="t-jur" titulo="Matriz jurídica" filas={a.juridico} />
      <Matriz id="t-tec" titulo="Matriz técnica" filas={a.tecnico} />
    </>
  );
}
