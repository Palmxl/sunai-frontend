import { useDatos } from "../datos";
import { Celda, diasDesde, fecha, Lampara } from "../formato";

export default function Carpeta() {
  const d = useDatos();

  const vigencia = (v: string | null) => {
    if (!v) return <Lampara tono="apagada">Sin vencimiento</Lampara>;
    const n = diasDesde(d.corte_datos, v);
    if (n < 0) return <Lampara tono="rojo">Vencido</Lampara>;
    if (n <= 30) return <Lampara tono="ambar">Vence en {n} días</Lampara>;
    return <Lampara tono="verde">Vigente</Lampara>;
  };

  return (
    <>
      <div className="cabeza">
        <div>
          <h1>Carpeta SUNAI</h1>
          <p>Documentos de la empresa con sus vigencias. Se cargan en la carpeta compartida; aquí solo se consultan.</p>
        </div>
      </div>
      <section className="hoja" aria-label="Documentos de la empresa">
        <div className="tabla-caja">
          <table className="datos fichas">
            <thead>
              <tr><th>Documento</th><th>Vigencia</th><th>Titular</th><th>Emisor</th><th>Expedición</th><th>Versión</th><th>Procesos afectados</th></tr>
            </thead>
            <tbody>
              {d.carpeta.map((c) => (
                <tr key={c.documento}>
                  <Celda t="Documento"><b>{c.documento}</b></Celda>
                  <Celda t="Vigencia">
                    {vigencia(c.vigencia)}
                    {c.vigencia && <div className="peq" style={{ marginTop: 4 }}>Hasta {fecha(c.vigencia, false)}</div>}
                  </Celda>
                  <Celda t="Titular">{c.titular}</Celda>
                  <Celda t="Emisor">{c.emisor}</Celda>
                  <Celda t="Expedición">{fecha(c.expedicion, false)}</Celda>
                  <Celda t="Versión">v{c.version}</Celda>
                  <Celda t="Procesos afectados">
                    {c.afecta.length ? c.afecta.map((p) => <div key={p} className="codigo" style={{ color: "var(--tinta)" }}>{p}</div>) : <span className="peq">Ninguno</span>}
                  </Celda>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
