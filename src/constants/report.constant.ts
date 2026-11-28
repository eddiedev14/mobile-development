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

export { REPORT_CATEGORIES, REPORT_ERROR_TEXT };
