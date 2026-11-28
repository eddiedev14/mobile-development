import { IonButton, IonContent, IonIcon, IonPage, IonSpinner } from "@ionic/react";
import { addCircleOutline, locateOutline } from "ionicons/icons";
import { ReportsMap } from "../components/map/ReportsMap";
import PointSummary from "../components/map/PointSummary";
import AppHeader from "../components/shared/AppHeader";
import ErrorRetry from "../components/shared/ErrorRetry";
import { usePoint } from "../hooks/point/usePoint";
import { useReports } from "../hooks/reports/useReports";

const MapPage = () => {
  const { reportes } = useReports();
  const { coords, clima, elevacion, status, error, locate } = usePoint();
  const isLocating = status === "loading";

  return (
    <IonPage>
      <AppHeader title="Mapa del campus" />

      <IonContent fullscreen scrollY={false}>
        <div className="relative h-full">
          <ReportsMap reportes={reportes} point={coords} />

          {/* Errores de ubicación / clima / elevación, con Reintentar */}
          {error && (
            <div className="absolute inset-x-4 top-4 z-[1100]">
              <ErrorRetry error={error} onRetry={locate} busy={isLocating} />
            </div>
          )}

          {/* Datos del punto + acciones */}
          <div className="absolute inset-x-4 bottom-4 z-[1100] flex items-end justify-between gap-3">
            {coords ? (
              <div className="p-3 rounded-xl border border-(--ion-color-primary) bg-(--ion-background-color)">
                <PointSummary
                  coords={coords}
                  clima={clima}
                  elevacion={elevacion}
                />
              </div>
            ) : (
              <span />
            )}

            <div className="flex flex-col gap-2">
              <IonButton routerLink="/reportar" color="light">
                <IonIcon slot="start" icon={addCircleOutline} />
                Reportar
              </IonButton>
              <IonButton disabled={isLocating} onClick={locate}>
                {isLocating ? (
                  <IonSpinner name="crescent" className="size-5" />
                ) : (
                  <>
                    <IonIcon slot="start" icon={locateOutline} />
                    Ubicarme
                  </>
                )}
              </IonButton>
            </div>
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default MapPage;
