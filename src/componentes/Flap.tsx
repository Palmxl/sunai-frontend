// Texto en celdas de paleta, como un tablero de salidas. El giro de las paletas es
// la única animación "de marca" de la web: corre solo la primera vez que se pinta el
// tablero en la sesión, porque Inicio se abre muchas veces al día.

let yaGiro = false;

/** True solo hasta que el tablero se pinte por primera vez en esta sesión. */
export const tocaGirar = () => !yaGiro;
export function marcarGiro() {
  yaGiro = true;
}

export default function Flap({
  texto,
  tono = "",
  gira = false,
  fila = 0,
}: {
  texto: string;
  tono?: "" | "ambar" | "rojo";
  gira?: boolean;
  fila?: number;
}) {
  const letras = [...texto];
  return (
    <>
      <span className={`flap ${tono} ${gira ? "gira" : ""}`} aria-hidden="true" style={{ ["--fila" as string]: fila }}>
        {letras.map((l, i) =>
          l === " " ? (
            <span key={i} className="c esp" />
          ) : (
            <span key={i} className="c">
              <span style={{ ["--i" as string]: i }}>{l}</span>
            </span>
          ),
        )}
      </span>
      <span className="sr">{texto}</span>
    </>
  );
}
