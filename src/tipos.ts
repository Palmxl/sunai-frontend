// Formato de datos.json. Lo escriben los agentes (Python) y la web solo lo lee.
// Si cambia un campo aquí, hay que cambiarlo también en el generador.

export type Fecha = string; // ISO 8601 con zona horaria

export type EstadoAgente = "trabajando" | "en_espera" | "bloqueado" | "sin_senal" | "ok";
export type EstadoOportunidad = "ADMISIBLE" | "PENDIENTE" | "EXCLUIDO" | "SIN_LECTURA";
export type Decision = "Aprobado" | "Observado" | "Descartado";
export type EstadoRequisito =
  | "ACREDITADO"
  | "FALTA_DOCUMENTO"
  | "REQUIERE_ACTUALIZACION"
  | "NO_CUMPLE"
  | "PENDIENTE_VERIFICACION"
  | "NO_APLICA";

export interface Agente {
  nombre: string;
  estado: EstadoAgente;
  detalle: string;
  ultima_correcta: Fecha;
  ultima_ejecucion: Fecha;
}

export interface ErrorAgente {
  fecha: Fecha;
  agente: string;
  texto: string;
}

export interface Oportunidad {
  id: string; // CO1.NTC.xxx
  numero: string; // referencia del proceso
  entidad: string;
  objeto: string;
  modalidad: string;
  linea: string;
  valor: number; // COP
  cierre: Fecha;
  cierre_confirmado: boolean;
  estado: EstadoOportunidad;
  motivo: string;
  decision: Decision | null;
  auditor: string;
  prioridad: string;
  analizado: boolean;
}

export interface Documento {
  nombre: string;
  tipo: string;
  version: number;
  paginas: number | null;
  leidas: number;
  ocr_pendiente: number;
  hash: string;
  bajado: boolean;
  analizado: boolean;
}

export interface Requisito {
  req: string;
  exigencia: string;
  pagina: string;
  cita: string;
  verificada: boolean;
  formato: string;
  firmante: string;
  evidencia: string;
  estado: EstadoRequisito;
  explicacion: string;
  responsable: string;
  accion: string;
}

export interface Analisis {
  fecha: Fecha;
  modelo: string;
  costo_usd: number;
  citas: { verificadas: number; total: number };
  resumen: string;
  alertas: string[];
  juridico: Requisito[];
  tecnico: Requisito[];
}

export interface Expediente {
  id: string;
  fase_anterior: string | null;
  estado_secop: string;
  suscrito: boolean;
  cronograma: { hito: string; fecha: Fecha }[];
  documentos: Documento[];
  analisis: Analisis | null;
}

export interface DocumentoEmpresa {
  documento: string;
  titular: string;
  emisor: string;
  expedicion: Fecha;
  vigencia: Fecha | null;
  version: number;
  afecta: string[];
}

export interface Evento {
  fecha: Fecha;
  quien: string;
  canal: string;
  proceso: string;
  accion: string;
  motivo: string;
}

export interface Sistema {
  presupuesto_mes_usd: number;
  gastado_mes_usd: number;
  reglas: { version: string; resumen: string[] };
  horarios: { agente: string; cuando: string }[];
  conectores: { nombre: string; estado: EstadoAgente }[];
  usuarios: { rol: string }[];
}

export interface Datos {
  version_formato: number;
  generado: Fecha;
  corte_datos: Fecha;
  agentes: Agente[];
  errores: ErrorAgente[];
  oportunidades: Oportunidad[];
  expedientes: Expediente[];
  carpeta: DocumentoEmpresa[];
  historial: Evento[];
  sistema: Sistema;
}
