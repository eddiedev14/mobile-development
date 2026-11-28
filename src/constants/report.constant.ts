import type {
  ReportCategory,
  ReportErrorKind,
} from "../interfaces/report.interface";

const REPORT_CATEGORIES: ReportCategory[] = [
  "Obstáculo",
  "Infraestructura",
  "Otro",
];

//? Texto principal que ve el usuario según qué falló (lo muestra ErrorRetry)
const REPORT_ERROR_TEXT: Record<ReportErrorKind, string> = {
  permission:
    "Permiso de ubicación denegado. Actívalo en los ajustes e inténtalo de nuevo.",
  location: "No se pudo obtener tu ubicación. Revisa que el GPS esté activo.",
  weather: "No se pudo consultar el clima del punto.",
  elevation: "No se pudo consultar la elevación del terreno.",
  save: "No se pudo guardar el reporte.",
};

//? Color del marcador en el mapa según la categoría
const CATEGORY_COLORS: Record<ReportCategory, string> = {
  Obstáculo: "#d97706",
  Infraestructura: "#2563eb",
  Otro: "#6b7280",
};

export { CATEGORY_COLORS, REPORT_CATEGORIES, REPORT_ERROR_TEXT };
