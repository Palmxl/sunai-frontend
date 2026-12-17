import { Link, useParams } from "react-router";
import Icono from "../componentes/Icono";
import { useDatos } from "../datos";
import { Celda, EnlacePendiente, fecha, Lampara, LamparaDecision, pesos } from "../formato";
import { ElegirProceso, SinExpediente, useProceso } from "./comun";

export default function Expediente() {
  const { id } = useParams();
  const d = useDatos();
  const { o, x } = useProceso();
  if (!id) return <ElegirProceso titulo="Expediente" destino="expediente" />;
  if (!o || !x) return <SinExpediente o={o} />;

  const bajados = x.documentos.filter((doc) => doc.bajado).length;
  const pendOcr = x.documentos.reduce((s, doc) => s + doc.ocr_pendiente, 0);
  const eventos = d.historial.filter((h) => h.proceso === o.numero).sort((a, b) => a.fecha.localeCompare(b.fecha));
  const corte = new Date(d.corte_datos).getTime();
  const siguiente = x.cronograma.find((c) => new Date(c.fecha).getTime() >= corte);

  return (
    <>
      <div className="cabeza">
        <div>
          <h1>{o.numero}</h1>
          <p>
            {o.entidad} · <span className="codigo">{o.id}</span>
            {x.fase_anterior && <span className="peq"> (fase anterior {x.fase_anterior})</span>}
          </p>
        </div>
        <div className="acciones">
          <EnlacePendiente title="Abre la ficha en SECOP" className="boton">Abrir en SECOP</EnlacePendiente>
          {x.analisis && (
            <Link className="boton primario" to={`/analisis/${o.id}`}>
              <Icono n="analisis" tam={16} /> Ver análisis jurídico y técnico
            </Link>
          )}
        </div>
      </div>

      <section className="hoja" aria-label="Ficha del proceso">
        <dl className="ficha">
          <div className="ancho"><dt className="rotulo">Objeto</dt><dd>{o.objeto}</dd></div>
          <div><dt className="rotulo">Valor</dt><dd>{pesos(o.valor)}</dd></div>
          <div><dt className="rotulo">Modalidad</dt><dd>{o.modalidad}</dd></div>
          <div>
            <dt className="rotulo">Cierre de ofertas</dt>
            <dd>
              {fecha(o.cierre)}
              <div style={{ marginTop: 4 }}>
                {o.cierre_confirmado ? <Lampara tono="verde">Confirmado</Lampara> : <Lampara tono="ambar">Sin confirmar</Lampara>}
              </div>
            </dd>
          </div>
          <div><dt className="rotulo">Estado en SECOP</dt><dd>{x.estado_secop}</dd></div>
          <div><dt className="rotulo">Suscripción</dt><dd>{x.suscrito ? <Lampara tono="verde">Suscrito</Lampara> : <Lampara tono="hueco">No suscrito</Lampara>}</dd></div>
          <div><dt className="rotulo">Decisión</dt><dd><LamparaDecision valor={o.decision} /></dd></div>
          <div className="ancho"><dt className="rotulo">Prioridad</dt><dd>{o.prioridad}</dd></div>
        </dl>
      </section>

      <section className="hoja" aria-labelledby="t-docs">
        <div className="hoja-cab">
          <h2 id="t-docs">Documentos</h2>
          <span className="peq">Publicados {x.documentos.length} · Bajados {bajados} · Páginas pendientes de OCR {pendOcr}</span>
        </div>
        <div className="tabla-caja">
          <table className="datos fichas">
            <thead>
              <tr><th>Documento</th><th>Tipo</th><th>Versión</th><th>Lectura</th><th>Hash</th><th>Estado</th></tr>
            </thead>
            <tbody>
              {x.documentos.map((doc) => (
                <tr key={doc.nombre}>
                  <Celda t="Documento">{doc.bajado ? <EnlacePendiente title="Abre el documento">{doc.nombre}</EnlacePendiente> : doc.nombre}</Celda>
                  <Celda t="Tipo">{doc.tipo}</Celda>
                  <Celda t="Versión">v{doc.version}</Celda>
                  <Celda t="Lectura">
                    {doc.paginas ? (
                      <>
                        <span className="progreso" aria-hidden="true">
                          <i style={{ width: `${Math.round((100 * doc.leidas) / doc.paginas)}%` }} />
                        </span>
                        {doc.leidas}/{doc.paginas} pág.
                      </>
                    ) : (
                      <span className="peq">—</span>
                    )}
                  </Celda>
                  <Celda t="Hash"><span className="codigo">{doc.hash}</span></Celda>
                  <Celda t="Estado">
                    {doc.analizado ? (
                      <Lampara tono="verde">Analizado</Lampara>
                    ) : doc.bajado ? (
                      <Lampara tono="ambar">Bajado, sin analizar</Lampara>
                    ) : (
                      <Lampara tono="apagada">No se baja</Lampara>
                    )}
                  </Celda>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="peq" style={{ marginTop: 12 }}>
          Solo se analiza el pliego definitivo. Una adenda nueva aparece aquí y marca el análisis como desactualizado.
        </p>
      </section>

      <div className="rejilla r2">
        <section className="hoja" aria-labelledby="t-crono">
          <h2 id="t-crono">Cronograma</h2>
          <ol className="paradas">
            {x.cronograma.map((c) => {
              const pasada = new Date(c.fecha).getTime() < corte;
              return (
                <li key={c.hito} className={pasada ? "pasada" : c === siguiente ? "siguiente" : ""}>
                  <span className="cuando">{fecha(c.fecha)}</span>
                  <span>{c.hito}{c === siguiente && <span className="sr"> (siguiente)</span>}</span>
                </li>
              );
            })}
          </ol>
        </section>
        <section className="hoja" aria-labelledby="t-hist">
          <h2 id="t-hist">Historial del proceso</h2>
          {eventos.length === 0 ? (
            <p className="peq">Sin movimientos registrados.</p>
          ) : (
            <ul className="lista">
              {eventos.map((h) => (
                <li key={h.fecha + h.accion}>
                  <span className="cuando">{fecha(h.fecha)}</span>
                  <span className="que"><b>{h.quien}</b> · {h.accion}<div className="peq">{h.motivo}</div></span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}
