import { IonButton } from "@ionic/react";
import PageHeader from "./PageHeader";
import { useAppHeader } from "../../hooks/shared/useAppHeader";
import { useAuth } from "../../hooks/auth/useAuth";

interface Props {
  //? Título que se muestra en el toolbar de la página
  title: string;
}

const AppHeader = ({ title }: Props) => {
  const { user } = useAuth();
  const { handleLogout } = useAppHeader();

  return (
    <PageHeader title={title}>
      <div className="flex items-center gap-2 pr-6">
        <span className="text-sm font-normal">@{user?.username}</span>
        <IonButton
          onClick={handleLogout}
          color="danger"
          fill="outline"
          size="small"
        >
          Cerrar Sesión
        </IonButton>
      </div>
    </PageHeader>
  );
};

export default AppHeader;
