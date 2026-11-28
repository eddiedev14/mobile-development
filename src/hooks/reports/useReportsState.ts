import type { NuevoReporte, Reporte } from '../../interfaces/report.interface';
import type { SupabaseRow } from '../../supabase/types/supabase.types';

export interface ReportsState {
  reportes: SupabaseRow<Reporte>[];
  isPending: boolean;
  error: string | null;
  //? Devuelve null si se guardó, o el mensaje de error si falló
  saveReport: (nuevo: NuevoReporte) => Promise<string | null>;
}

const NOT_IMPLEMENTED = 'TODO: implementar saveReport';

/**
 * TODO(Eddie): persistir y leer los reportes con el hook genérico de Supabase.
 *
 * QUÉ SE BUSCA
 *  Que `reportes` traiga de la tabla `reportes` todos los reportes guardados (al
 *  abrir la app y tras iniciar sesión) y que `saveReport` inserte uno nuevo. El
 *  mapa pinta un marcador por cada elemento de `reportes`.
 *
 * LO QUE YA ESTÁ LISTO
 *  - supabase/hooks/useSupabaseTable.ts: CRUD genérico de una tabla. Lee, ordena y
 *    mantiene la lista local sincronizada. Léelo antes de usarlo.
 *  - interfaces/report.interface.ts: `Reporte` (fila completa) y `NuevoReporte`
 *    (lo que se envía: la base de datos completa id, created_at y user_id).
 *  - REFERENCIA: `git show challenge-08:src/hooks/tasks/useTaskieState.ts`
 *
 * CÓMO HACERLO
 *  1. Saca el usuario con `useAuth()`.
 *  2. Llama `useSupabaseTable<Reporte, NuevoReporte>("reportes", { ... })` con:
 *       - `enabled: !!user`  → este provider se monta ANTES del login; sin esto
 *         la consulta se hace sin sesión y la lista llega vacía.
 *       - `orderBy: { column: "created_at", ascending: false }`
 *       - `realtime: false`  → no se necesita la suscripción en vivo.
 *  3. `saveReport(nuevo)` llama a `add(nuevo)` del hook. `add` ya mete la fila
 *     nueva en `results`, por eso el marcador aparece sin recargar.
 *  4. Devuelve `{ reportes: results, isPending, error, saveReport }`.
 *
 * CÓMO COMPROBARLO
 *  Guarda un reporte y mira la fila en Supabase (Table Editor). Recarga la
 *  página: el reporte debe volver a aparecer en el mapa.
 */
export const useReportsState = (): ReportsState => {
  return {
    reportes: [],
    isPending: false,
    error: null,
    saveReport: async () => NOT_IMPLEMENTED,
  };
};
