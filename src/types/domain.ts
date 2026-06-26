/**
 * Tipos del dominio jurídico.
 *
 * Adopción gradual: los archivos .js pueden importar estos tipos con JSDoc.
 * Los archivos nuevos se crean directamente en .tsx/.ts.
 */

// ─── Entidades base ──────────────────────────────────────────────────────────

export interface Voto {
  tipo: "mayoría" | "concurrencia" | "disidencia" | string;
  ministros: string[];
  decision?: string;
  resumen?: string;
  anchor?: string;
  htmlAnchor?: string;
  ctx?: string;
  considerando?: string;
  paginaPdf?: number;
  page?: number;
  pagina?: number;
}

export interface Sumario {
  id?: string;
  texto?: string;
  voces?: string[];
}

export interface Dictamen {
  titulo?: string;
  pdf?: string;
  url?: string;
}

export interface Resena {
  titulo: string;
  texto?: string;
}

export interface DocumentoPdf {
  titulo?: string;
  url: string;
}

export interface MasInformacion {
  tipo?: string;
  titulo?: string;
  url?: string;
  label?: string;
}

// ─── Entidad principal ───────────────────────────────────────────────────────

export interface Fallo {
  id: string;
  slug?: string;
  fecha: string;                // "DD/MM/YYYY"
  expediente?: string;
  titulo?: string;
  causa: string;
  materia: string;
  estado: string;
  cita?: string;
  destacado?: boolean;

  resumen?: string;
  textoHtml?: string;
  textoCompleto?: string;

  pdfUrl?: string;
  documentoPdf?: DocumentoPdf;

  voces?: string[];
  votos?: Voto[];
  sumarios?: Sumario[];
  dictamen?: Dictamen;
  resena?: Resena;

  fallosCitados?: (string | Partial<Fallo>)[];
  citanEsteFallo?: (string | Partial<Fallo>)[];

  articulosBiblioteca?: { titulo?: string; url?: string }[];
  normasConsideradas?: string[];
  normas?: string[];
  aperturaInstancia?: string[];
  apertura?: string[];
  masInformacion?: MasInformacion[];

  // Campos legacy con múltiples nombres (normalizar con @deprecated)
  /** @deprecated usar materia */
  area?: string;
  /** @deprecated usar nroSecretaria */
  secretaria?: string | number;
  nroSecretaria?: string | number;
  numeroSecretaria?: string | number;
  secretariaNumero?: string | number;
}

// ─── Parámetros de filtro ─────────────────────────────────────────────────────

export interface FallosFilterParams {
  materia?: string | null;
  voz?: string | null;
  fecha?: string | null;
  norma?: string | null;
  cita?: string | null;
  estado?: string | null;
  secretaria?: string | null;
  sort?: string;
  soloConResena?: boolean | string | null;
  acuerdoFecha?: string | null;
  acuerdoAnio?: string | null;
  acuerdoMes?: string | null;
  query?: string | null;
  [key: string]: unknown;
}

export interface SumariosFilterParams {
  voice?: string | null;
  fallo?: string | null;
  textoLibre?: string | null;
  autos?: string | null;
  desde?: string | null;
  hasta?: string | null;
}

// ─── Navegación ───────────────────────────────────────────────────────────────

export type GoFn = (route: string, params?: Record<string, unknown>) => void;
