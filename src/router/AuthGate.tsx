import { useEffect, type ReactNode } from 'react';
import { useIonRouter } from '@ionic/react';
import { useLocation } from 'react-router-dom';
import PageLoader from '../components/shared/PageLoader';
import { useAuth } from '../hooks/auth/useAuth';

interface Props {
  //? Rutas públicas, o sea las que se pueden ver SIN sesión (login, signup).
  //? Cualquier otra ruta es privada: no hay que envolver cada página, así no
  //? se puede olvidar una.
  publicRoutes: string[];
  children: ReactNode;
}

const AuthGate = ({ publicRoutes, children }: Props) => {
  const { user, userLoading } = useAuth();
  const { pathname } = useLocation();
  const ionRouter = useIonRouter();

  const isLoggedIn = !!user;
  const isPublicRoute = publicRoutes.includes(pathname);

  //? A dónde hay que mandar al usuario (null = está donde debe estar)
  let redirectTo: string | null = null;
  if (!userLoading) {
    if (isLoggedIn && isPublicRoute) redirectTo = '/'; // ya inició sesión: no necesita login
    if (!isLoggedIn && !isPublicRoute) redirectTo = '/login'; // ruta privada sin sesión
  }

  useEffect(() => {
    //? "root" + "replace": reinicia el historial, el botón atrás no vuelve a
    //? una pantalla de la sesión anterior
    if (redirectTo) ionRouter.push(redirectTo, 'root', 'replace');
  }, [redirectTo, ionRouter]);

  return (
    <>
      {children}
      {(userLoading || redirectTo) && <PageLoader />}
    </>
  );
};

export default AuthGate;
