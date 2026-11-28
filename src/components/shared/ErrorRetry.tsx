import { IonButton, IonSpinner } from "@ionic/react";
import { REPORT_ERROR_TEXT } from "../../constants/report.constant";
import type { ReportError } from "../../interfaces/report.interface";

interface Props {
  error: ReportError;
  //? Qué volver a intentar (depende de `error.kind`: lo decide quien usa el componente)
  onRetry: () => void;
  //? true mientras hay una operación en curso: el botón se deshabilita
  busy?: boolean;
}

//? Aviso de error con el botón Reintentar. El texto sale del `kind` del error.
const ErrorRetry = ({ error, onRetry, busy = false }: Props) => {
  return (
    <div
      role="alert"
      className="flex items-center gap-3 p-3 rounded-xl border border-(--ion-color-danger) bg-(--ion-background-color)"
    >
      <div className="flex-1 text-sm">
        <p className="font-medium text-(--ion-color-danger)">
          {REPORT_ERROR_TEXT[error.kind]}
        </p>
        {error.message && (
          <p className="mt-0.5 font-light opacity-70">{error.message}</p>
        )}
      </div>

      <IonButton size="small" color="danger" disabled={busy} onClick={onRetry}>
        {busy ? <IonSpinner name="crescent" className="size-4" /> : "Reintentar"}
      </IonButton>
    </div>
  );
};

export default ErrorRetry;
