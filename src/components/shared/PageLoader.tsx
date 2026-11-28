import { Loader } from "./Loader";

//? Overlay de carga a pantalla completa. NO es un <IonPage>: se dibuja encima
//? de las rutas sin reemplazarlas, así el <IonRouterOutlet> nunca se desmonta
//? (si se desmonta, Ionic deja páginas invisibles al volver a montarlo).
const PageLoader = () => {
  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-(--ion-background-color)">
      <Loader />
    </div>
  );
};

export default PageLoader;
