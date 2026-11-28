import { IonIcon, IonLabel, IonTabBar, IonTabButton } from "@ionic/react";
import { addCircleOutline, mapOutline } from "ionicons/icons";

//? Tabs principales de la app
const AppTabs = () => {
  return (
    <IonTabBar slot="bottom" className="pb-[env(safe-area-inset-bottom)]">
      <IonTabButton tab="map" href="/">
        <IonIcon icon={mapOutline} />
        <IonLabel>Mapa</IonLabel>
      </IonTabButton>

      <IonTabButton tab="report" href="/reportar">
        <IonIcon icon={addCircleOutline} />
        <IonLabel>Reportar</IonLabel>
      </IonTabButton>
    </IonTabBar>
  );
};

export default AppTabs;
