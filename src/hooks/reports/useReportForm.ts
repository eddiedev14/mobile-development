import { useState } from "react";
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router';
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

  //* Navigate
  const navigate = useNavigate();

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
    navigate('/', { replace: true });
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
