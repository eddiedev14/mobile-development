//? Categorías permitidas (la tabla `reportes` las valida con un CHECK)
export type ReportCategory = "Obstáculo" | "Infraestructura" | "Otro";

export interface Coordenadas {
  latitud: number;
  longitud: number;
}

//? Lectura del acelerómetro (m/s²)
export interface Acelerometro {
  x: number;
  y: number;
  z: number;
}

//? Condiciones del punto según Open-Meteo (current.temperature_2m y current.relative_humidity_2m)
export interface Clima {
  temperatura_c: number;
  humedad_pct: number;
}

//? Reporte COMPLETO, tal cual se inserta en la tabla `reportes`.
//? No lleva `id`, `created_at` ni `user_id`: los completa la base de datos.
export interface NuevoReporte {
  categoria: ReportCategory;
  descripcion: string;
  latitud: number;
  longitud: number;
  accel_x: number;
  accel_y: number;
  accel_z: number;
  temperatura_c: number;
  humedad_pct: number;
}

//? Fila de la tabla `reportes` (el `id` lo agrega SupabaseRow<Reporte>)
export interface Reporte extends NuevoReporte {
  created_at: string;
  user_id: string;
}

//? Reporte mientras se arma: cualquier campo puede faltar.
//? `isReportComplete` lo convierte en NuevoReporte cuando ya está todo.
export type ReporteDraft = Partial<NuevoReporte>;

//? Qué falló, para mostrar el mensaje correcto y saber qué reintentar:
//?  permission → el usuario negó el permiso de ubicación
//?  location   → hay permiso pero no se pudo leer la posición (GPS apagado, tiempo agotado)
//?  weather    → falló la consulta del clima
//?  elevation  → falló la consulta de la elevación (no bloquea el reporte)
//?  save       → falló el guardado en Supabase
export type ReportErrorKind =
  | "permission"
  | "location"
  | "weather"
  | "elevation"
  | "save";

export interface ReportError {
  kind: ReportErrorKind;
  //? Detalle opcional (ej. el mensaje de la base de datos); el texto principal
  //? de cada `kind` lo pone ErrorRetry
  message?: string;
}
