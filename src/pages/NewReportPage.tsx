import {
  IonButton,
  IonContent,
  IonLabel,
  IonPage,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
  IonTextarea,
} from "@ionic/react";
import PointSummary from "../components/map/PointSummary";
import ReportStep from "../components/reports/ReportStep";
import AppHeader from "../components/shared/AppHeader";
import ErrorRetry from "../components/shared/ErrorRetry";
import { REPORT_CATEGORIES } from "../constants/report.constant";
import { usePoint } from "../hooks/point/usePoint";
import { useReportForm } from "../hooks/reports/useReportForm";
import type { ReportCategory } from "../interfaces/report.interface";

const MAX_DESCRIPTION = 200;

const NewReportPage = () => {
  const point = usePoint();
  const {
    categoria,
    setCategoria,
    descripcion,
    setDescripcion,
    accelerometer,
    isComplete,
    isSaving,
    error: saveError,
    submit,
  } = useReportForm();

  const isLocating = point.status === "loading";
  //? El paso 1 está listo cuando hay posición y clima (la elevación es opcional)
  const hasPoint = point.coords !== null && point.clima !== null;
  const hasSample = accelerometer.sample !== null;
  const { reading } = accelerometer;
  //? Mientras se mide se muestra la lectura en vivo; al terminar, la muestra guardada
  const shownValues = accelerometer.isCapturing
    ? reading
    : (accelerometer.sample ?? reading);

  return (
    <IonPage>
      <AppHeader title="Nuevo reporte" />

      <IonContent fullscreen>
        <main className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
          {/* 1. Ubicación + clima + elevación */}
          <ReportStep number={1} title="Ubicación" done={hasPoint} locked={false}>
            {point.coords ? (
              <PointSummary
                coords={point.coords}
                clima={point.clima}
                elevacion={point.elevacion}
              />
            ) : (
              <p className="text-sm font-light opacity-70">
                Aún no has capturado tu ubicación.
              </p>
            )}

            {point.error && (
              <ErrorRetry
                error={point.error}
                onRetry={point.locate}
                busy={isLocating}
              />
            )}

            <IonButton
              fill={hasPoint ? "outline" : "solid"}
              disabled={isLocating}
              onClick={point.locate}
            >
              {isLocating ? (
                <IonSpinner name="crescent" className="size-5" />
              ) : hasPoint ? (
                "Actualizar ubicación"
              ) : (
                "Capturar ubicación"
              )}
            </IonButton>
          </ReportStep>

          {/* 2. Movimiento (acelerómetro, 3 segundos) */}
          <ReportStep number={2} title="Movimiento" done={hasSample} locked={!hasPoint}>
            <p className="font-mono text-sm">
              {shownValues
                ? `x ${shownValues.x.toFixed(2)} · y ${shownValues.y.toFixed(2)} · z ${shownValues.z.toFixed(2)}`
                : "x — · y — · z —"}
            </p>

            {accelerometer.isCapturing && (
              <p className="text-sm font-light opacity-70">
                Midiendo… mueve el teléfono.
              </p>
            )}
            {accelerometer.noReading && (
              <p className="text-sm text-(--ion-color-danger)">
                No se recibió ninguna lectura del acelerómetro. Inténtalo de nuevo.
              </p>
            )}

            <IonButton
              fill={hasSample ? "outline" : "solid"}
              disabled={accelerometer.isCapturing}
              onClick={accelerometer.capture}
            >
              {accelerometer.isCapturing ? (
                <IonSpinner name="crescent" className="size-5" />
              ) : (
                "Capturar movimiento"
              )}
            </IonButton>
          </ReportStep>

          {/* 3. Categoría + descripción */}
          <ReportStep number={3} title="Hallazgo" done={isComplete} locked={!hasSample}>
            <IonSegment
              value={categoria ?? undefined}
              onIonChange={(e) =>
                setCategoria(e.detail.value as ReportCategory)
              }
            >
              {REPORT_CATEGORIES.map((category) => (
                <IonSegmentButton key={category} value={category}>
                  <IonLabel>{category}</IonLabel>
                </IonSegmentButton>
              ))}
            </IonSegment>

            <IonTextarea
              label="Descripción"
              labelPlacement="floating"
              placeholder="e.g. Árbol caído sobre el sendero"
              fill="outline"
              counter
              maxlength={MAX_DESCRIPTION}
              rows={3}
              value={descripcion}
              onIonInput={(e) => setDescripcion(e.detail.value ?? "")}
            />

            {saveError && (
              <ErrorRetry error={saveError} onRetry={submit} busy={isSaving} />
            )}

            <IonButton disabled={!isComplete || isSaving} onClick={submit}>
              {isSaving ? (
                <IonSpinner name="crescent" className="size-5" />
              ) : (
                "Guardar reporte"
              )}
            </IonButton>
          </ReportStep>
        </main>
      </IonContent>
    </IonPage>
  );
};

export default NewReportPage;
