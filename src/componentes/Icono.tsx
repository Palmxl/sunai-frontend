// Iconos dibujados a mano en una sola retícula de 20 px, trazo 1.6, puntas redondas.
const TRAZOS = {
  inicio: "M3.5 3.5h5.5v5.5H3.5zM11 3.5h5.5v5.5H11zM3.5 11h5.5v5.5H3.5zM11 11h5.5v5.5H11z",
  oportunidades: "M7 5h9.5M7 10h9.5M7 15h9.5M3.5 5h.01M3.5 10h.01M3.5 15h.01",
  expediente: "M2.75 5.5a1.5 1.5 0 0 1 1.5-1.5h3.5l1.75 2h6.25a1.5 1.5 0 0 1 1.5 1.5v7.75a1.5 1.5 0 0 1-1.5 1.5H4.25a1.5 1.5 0 0 1-1.5-1.5z",
  analisis: "M5 3.25h7.5L16 6.75v10H5zM12.5 3.25v3.5H16M7.75 11.25l1.75 1.75 3.25-3.5",
  carpeta: "M3.25 7h13.5v8.75a1 1 0 0 1-1 1H4.25a1 1 0 0 1-1-1zM7 7V4.75a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V7M3.25 10.75h13.5",
  historial: "M3.5 10a6.5 6.5 0 1 0 1.9-4.6M3.25 3.5v2.75H6M10 6.5V10l2.5 1.75",
  sistema: "M10 3v2M10 15v2M3 10h2M15 10h2M5.05 5.05l1.4 1.4M13.55 13.55l1.4 1.4M5.05 14.95l1.4-1.4M13.55 6.45l1.4-1.4M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5",
  menu: "M3.5 6h13M3.5 10h13M3.5 14h13",
  cerrar: "M5 5l10 10M15 5L5 15",
  externo: "M8 4.5H4.5v11h11V12M11.5 4.5h4v4M15.25 4.75 9 11",
  volver: "M8.5 5 3.5 10l5 5M4 10h12.5",
  buscar: "M8.75 14.5a5.75 5.75 0 1 0 0-11.5 5.75 5.75 0 0 0 0 11.5zM13 13l3.75 3.75",
  alerta: "M10 3.25 17.25 16H2.75zM10 8.25v3.5M10 13.9h.01",
  reloj: "M10 16.75a6.75 6.75 0 1 0 0-13.5 6.75 6.75 0 0 0 0 13.5zM10 6.25V10l2.5 1.5",
  check: "M4.5 10.5 8 14l7.5-8",
  cruz: "M6 6l8 8M14 6l-8 8",
} as const;

export type NombreIcono = keyof typeof TRAZOS;

export default function Icono({ n, tam = 20, titulo }: { n: NombreIcono; tam?: number; titulo?: string }) {
  return (
    <svg
      width={tam}
      height={tam}
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={titulo ? undefined : true}
      role={titulo ? "img" : undefined}
    >
      {titulo && <title>{titulo}</title>}
      <path d={TRAZOS[n]} />
    </svg>
  );
}
