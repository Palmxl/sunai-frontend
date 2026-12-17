import { useDatos } from "../datos";
import { Celda, fecha, LamparaDecision } from "../formato";

export default function Historial() {
  const d = useDatos();
  const eventos = [...d.historial].sort((a, b) => b.fecha.localeCompare(a.fecha));

  return (
    <>
      <div className="cabeza">
        <div>
          <h1>Historial</h1>
          <p>Quién hizo cada cambio, cuándo y por qué. Las decisiones llegan desde Telegram.</p>
        </div>
      </div>
      <section className="hoja" aria-label="Historial de cambios">
        <div className="tabla-caja">
          <table className="datos fichas">
            <thead>
              <tr><th>Fecha</th><th>Acción</th><th>Proceso</th><th>Quién</th><th>Canal</th><th>Motivo</th></tr>
            </thead>
            <tbody>
              {eventos.map((h) => (
                <tr key={h.fecha + h.proceso + h.accion}>
                  <Celda t="Fecha"><span style={{ whiteSpace: "nowrap" }}>{fecha(h.fecha)}</span></Celda>
                  <Celda t="Acción"><LamparaDecision valor={h.accion} /></Celda>
                  <Celda t="Proceso"><span className="codigo" style={{ color: "var(--tinta)" }}>{h.proceso}</span></Celda>
                  <Celda t="Quién"><b>{h.quien}</b></Celda>
                  <Celda t="Canal">{h.canal}</Celda>
                  <Celda t="Motivo">{h.motivo}</Celda>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
