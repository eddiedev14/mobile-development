import type { NuevoReporte, ReporteDraft } from "../interfaces/report.interface";

/**
 * TODO(Eddie): decidir si un reporte ya se puede guardar.
 *
 * QUÉ SE BUSCA
 *  El enunciado dice: "se debe guardar el reporte SOLO cuando estén completos los
 *  datos". Esta función es la única puerta de entrada al guardado.
 *
 * ENTRADA  `draft`: Partial<NuevoReporte> (cualquier campo puede faltar).
 * SALIDA   `draft is NuevoReporte`: un type guard. Si devuelve true, TypeScript
 *          tratará el draft como NuevoReporte y podrás pasarlo a `saveReport`
 *          sin conversiones.
 *
 * CÓMO HACERLO
 *  Revisa que:
 *   - categoria exista (y sea una de REPORT_CATEGORIES, constants/report.constant.ts)
 *   - descripcion no esté vacía (ojo con los espacios: usa trim())
 *   - latitud y longitud sean números (¡0 es una coordenada válida, no uses `!value`!)
 *   - accel_x, accel_y y accel_z sean números (el 0 también es válido)
 *   - temperatura_c y humedad_pct sean números
 *
 * CÓMO COMPROBARLO
 *  Un draft sin acelerómetro o con descripción "   " debe dar false; uno con
 *  accel_x = 0 y todo lo demás lleno debe dar true.
 */
//? Borra este eslint-disable al implementar la función (solo existe porque el stub no usa `draft`)
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export const isReportComplete = (draft: ReporteDraft): draft is NuevoReporte =>
  false;
