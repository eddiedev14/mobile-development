import { useState } from "react";
import { toast } from 'react-toastify';
import type {
  ReportCategory,
  ReportError,
  ReporteDraft,
} from "../../interfaces/report.interface";
import { isReportComplete } from "../../utils/report";
import { usePoint } from "../point/usePoint";
import { useAccelerometer } from "../sensors/useAccelerometer";
import { useReports } from "./useReports";

//? Estado del reporte que se está creando (pantalla NewReportPage).
//? Junta los tres pasos: punto (PointContext), movimiento (acelerómetro) y
//? categoría + descripción (campos del formulario).
export const useReportForm = () => {
  //* Custom hooks
  const { coords, clima } = usePoint();
  const { saveReport } = useReports();
  const accelerometer = useAccelerometer();

  //* States
  const [categoria, setCategoria] = useState<ReportCategory | null>(null);
  const [descripcion, setDescripcion] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  //? Error del guardado (kind "save"). Los errores de ubicación/clima viven en PointContext.
  const [error, setError] = useState<ReportError | null>(null);

  //? Lo que se tiene hasta ahora. Cualquier campo puede faltar: `isReportComplete`
  //? dice cuándo ya se puede guardar.
  const draft: ReporteDraft = {
    categoria: categoria ?? undefined,
    descripcion,
    latitud: coords?.latitud,
    longitud: coords?.longitud,
    accel_x: accelerometer.sample?.x,
    accel_y: accelerometer.sample?.y,
    accel_z: accelerometer.sample?.z,
    temperatura_c: clima?.temperatura_c,
    humedad_pct: clima?.humedad_pct,
  };
  const isComplete = isReportComplete(draft);

  //* Functions
  //? Deja el formulario en blanco para un reporte nuevo
  const reset = () => {
    setCategoria(null);
    setDescripcion("");
    setError(null);
    accelerometer.reset();
  };

  /**
   * TODO(Eddie): validar y guardar el reporte.
   *
   * QUÉ SE BUSCA
   *  Guardar el reporte SOLO si está completo, avisar que se guardó y limpiar el
   *  formulario. Si el guardado falla, no perder lo que el usuario escribió.
   *
   * LO QUE YA ESTÁ LISTO (en este mismo archivo)
   *  `draft` (lo que se tiene), `saveReport` (de useReportsState, tarea 2),
   *  `setIsSaving`, `setError`, `reset` y `isReportComplete` (utils/report.ts).
   *
   * CÓMO HACERLO
   *  1. Si `!isReportComplete(draft)`: no hagas NINGUNA petición. Sal con un
   *     toast.error explicando que faltan datos (react-toastify, como en
   *     useAuthForm). El type guard te deja usar `draft` como NuevoReporte
   *     justo después de esa comprobación.
   *  2. `setIsSaving(true)`, `const err = await saveReport(draft)` y al final
   *     `setIsSaving(false)` (piensa si va en un `finally`).
   *  3. Si `err` no es null: `setError({ kind: "save", message: err })` y sal SIN
   *     llamar a `reset()`: así el usuario puede pulsar Reintentar y el
   *     formulario sigue lleno. (ErrorRetry ya llama a `submit` otra vez.)
   *  4. Si salió bien: `setError(null)`, `toast.success("Reporte guardado")` y `reset()`.
   *     El marcador aparece solo en el mapa (el hook genérico ya agregó la fila).
   *
   * CÓMO COMPROBARLO
   *  - Sin descripción no debe salir ninguna petición (míralo en la pestaña Red).
   *  - Con la red apagada: aparece el error y "Reintentar" guarda al volver la red,
   *    con los mismos datos.
   *  - Al guardar bien, el formulario queda vacío y el mapa tiene un marcador más.
   */
  const submit = async () => {
    if (!isReportComplete(draft)) {
      toast.error('¡Todos los campos son obligatorios!');
      return;
    }

    setIsSaving(true);
    const savingError = await saveReport(draft);
    setIsSaving(false);

    if (savingError) {
      setError({ kind: 'save', message: savingError });
      return;
    }

    setError(null);
    toast.success('¡Reporte guardado!');
    reset();
  };

  return {
    categoria,
    setCategoria,
    descripcion,
    setDescripcion,
    accelerometer,
    draft,
    isComplete,
    isSaving,
    error,
    submit,
  };
};
