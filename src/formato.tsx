import type { ReactNode } from "react";
import Icono from "./componentes/Icono";
import type { Decision, EstadoAgente, EstadoOportunidad, EstadoRequisito } from "./tipos";

export function fecha(iso: string | null | undefined, conHora = true): string {
  if (!iso) return "—";
  const f = new Date(iso);
  const dia = f
    .toLocaleDateString("es-CO", { day: "numeric", month: "short" })
    .replace(".", "")
    .replace(" de ", " ");
  if (!conHora) return dia;
  return `${dia}, ${f.toLocaleTimeString("es-CO", { hour: "numeric", minute: "2-digit" })}`;
}

/** Hora de 24 h para el tablero: "16 DIC 14:00". */
export function horaTablero(iso: string): { dia: string; hora: string } {
  const f = new Date(iso);
  const dia = f.toLocaleDateString("es-CO", { day: "2-digit", month: "short" }).replace(".", "").replace(" de ", " ");
  const hora = f.toLocaleTimeString("es-CO", { hour: "2-digit", minute: "2-digit", hour12: false });
  return { dia: dia.toUpperCase(), hora };
}

export const millones = (v: number) => `$ ${Math.round(v / 1e6).toLocaleString("es-CO")} M`;
export const pesos = (v: number) => `$ ${v.toLocaleString("es-CO")}`;

/** Días entre la fecha de corte y otra fecha (positivo = en el futuro). */
export const diasDesde = (desde: string, hasta: string) =>
  Math.ceil((new Date(hasta).getTime() - new Date(desde).getTime()) / 864e5);

export type Tono = "" | "verde" | "ambar" | "rojo" | "hueco" | "apagada";

/** Lámpara de estado: un punto de color y el nombre del estado. */
export function Lampara({ tono = "", vivo = false, children }: { tono?: Tono; vivo?: boolean; children: ReactNode }) {
  return <span className={`lampara ${tono} ${vivo ? "vivo" : ""}`}>{children}</span>;
}

export const AGENTE: Record<EstadoAgente, [string, Tono]> = {
  trabajando: ["Trabajando", "verde"],
  en_espera: ["En espera", ""],
  bloqueado: ["Bloqueado", "rojo"],
  sin_senal: ["Sin señal", "ambar"],
  ok: ["Conectado", "verde"],
};

export const ESTADO: Record<EstadoOportunidad, [string, Tono]> = {
  ADMISIBLE: ["Admitido", "verde"],
  PENDIENTE: ["Por verificar", "ambar"],
  EXCLUIDO: ["Descartado", "apagada"],
  SIN_LECTURA: ["Sin lectura", "hueco"],
};

export const REQUISITO: Record<EstadoRequisito, [string, Tono]> = {
  ACREDITADO: ["Acreditado", "verde"],
  FALTA_DOCUMENTO: ["Falta documento", "ambar"],
  REQUIERE_ACTUALIZACION: ["Requiere actualización", "ambar"],
  NO_CUMPLE: ["No cumple", "rojo"],
  PENDIENTE_VERIFICACION: ["Por verificar", "hueco"],
  NO_APLICA: ["No aplica", "apagada"],
};

const TONO_DECISION: Record<Decision, Tono> = { Aprobado: "verde", Observado: "ambar", Descartado: "rojo" };

export function LamparaEstado<K extends string>({ mapa, valor }: { mapa: Record<K, [string, Tono]>; valor: K }) {
  const [texto, tono] = mapa[valor];
  return (
    <Lampara tono={tono} vivo={valor === "trabajando"}>
      {texto}
    </Lampara>
  );
}

export function LamparaDecision({ valor }: { valor: string | null }) {
  if (!valor) return <Lampara tono="hueco">Sin decisión</Lampara>;
  return <Lampara tono={TONO_DECISION[valor as Decision] ?? ""}>{valor}</Lampara>;
}

/** Celda que en el celular se lee como "etiqueta: valor". */
export function Celda({ t, className, children }: { t: string; className?: string; children: ReactNode }) {
  return (
    <td data-t={t} className={className}>
      <div>{children}</div>
    </td>
  );
}

/** Enlace que todavía no lleva a ningún lado (maqueta): se ve, pero no navega. */
export function EnlacePendiente({ children, title, className }: { children: ReactNode; title?: string; className?: string }) {
  return (
    <a href="#" title={title} className={`externo ${className ?? ""}`} onClick={(e) => e.preventDefault()}>
      {children}
      <Icono n="externo" tam={14} />
    </a>
  );
}
