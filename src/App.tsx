import { Navigate, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, IonTabs, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';
import '@ionic/react/css/palettes/dark.system.css';
import './theme/variables.css';

import { AuthPage, HomePage } from './pages';
import { useAuth } from './hooks/auth/useAuth';
import AppTabs from './components/shared/AppTabs';
import Alert from './components/shared/Alert';
import AuthGate from './router/AuthGate';

setupIonicReact();

//? Rutas PÚBLICAS: las únicas a las que se puede entrar SIN sesión iniciada.
const PUBLIC_ROUTES = ['/login', '/signup'];

const AppRoutes = () => {
  const { user } = useAuth();

  return (
    <IonTabs>
      <IonRouterOutlet>
        {/* Rutas públicas (sin sesión) */}
        <Route path="/login" element={<AuthPage />} />
        <Route path="/signup" element={<AuthPage isSignup />} />

        {/* Rutas privadas (con sesión): todo lo que no esté en PUBLIC_ROUTES */}
        <Route path="/" element={<HomePage />} />

        {/* TODO: agregar aquí las rutas del parcial. Quedan protegidas por
            <AuthGate>. Si una pantalla requiere internet, envolverla con
            <ConnectionGuard> (components/shared/ConnectionGuard). */}

        <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
      </IonRouterOutlet>

      <Alert />
      {user && <AppTabs />}
    </IonTabs>
  );
};

const App = () => {
  return (
    <IonApp>
      <IonReactRouter>
        <AuthGate publicRoutes={PUBLIC_ROUTES}>
          <AppRoutes />
        </AuthGate>
      </IonReactRouter>
    </IonApp>
  );
};

export default App;
