import { useDatos } from "../datos";
import { AGENTE, LamparaEstado } from "../formato";

export default function Sistema() {
  const s = useDatos().sistema;
  const pct = Math.round((100 * s.gastado_mes_usd) / s.presupuesto_mes_usd);

  return (
    <>
      <div className="cabeza">
        <div>
          <h1>Sistema</h1>
          <p>Estado de las conexiones, consumo de IA y reglas vigentes. Esta página no guarda claves ni secretos.</p>
        </div>
      </div>

      <div className="rejilla r2">
        <section className="hoja" aria-labelledby="t-con">
          <h2 id="t-con">Conectores</h2>
          <ul className="lista">
            {s.conectores.map((c) => (
              <li key={c.nombre}><span className="que">{c.nombre}</span><LamparaEstado mapa={AGENTE} valor={c.estado} /></li>
            ))}
          </ul>
        </section>
        <section className="hoja" aria-labelledby="t-uso">
          <h2 id="t-uso">Consumo de modelos este mes</h2>
          <div className="cifra-grande">USD {s.gastado_mes_usd.toFixed(2)}</div>
          <p className="peq" style={{ marginTop: 6 }}>de USD {s.presupuesto_mes_usd} autorizados ({pct} %)</p>
          <div className="medidor" role="meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label="Presupuesto usado">
            <i style={{ width: `${pct}%` }} />
          </div>
        </section>
        <section className="hoja" aria-labelledby="t-reglas">
          <div className="hoja-cab">
            <h2 id="t-reglas">Reglas comerciales</h2>
            <span className="codigo">{s.reglas.version}</span>
          </div>
          <ul className="alertas">{s.reglas.resumen.map((r) => <li key={r}>{r}</li>)}</ul>
        </section>
        <section className="hoja" aria-labelledby="t-hor">
          <h2 id="t-hor">Horarios</h2>
          <ul className="lista">
            {s.horarios.map((h) => (
              <li key={h.agente}><span className="que"><b>{h.agente}</b><div className="peq">{h.cuando}</div></span></li>
            ))}
          </ul>
        </section>
      </div>

      <section className="hoja" aria-labelledby="t-usu">
        <h2 id="t-usu">Usuarios con acceso</h2>
        <ul className="lista">
          {s.usuarios.map((u) => (
            <li key={u.rol}><span className="que">{u.rol}</span></li>
          ))}
        </ul>
        <p className="peq" style={{ marginTop: 10 }}>El acceso lo controla el hosting; la página no tiene inicio de sesión propio.</p>
      </section>
    </>
  );
}
