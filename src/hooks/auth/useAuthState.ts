import { useState } from "react";
import type {
  UserDoc,
  UserLogin,
  UserRegister,
} from "../../interfaces/user.interface";

//? Forma que consumen AuthContext, AuthGate, useAuthForm y AppHeader.
//? Mantén estos nombres y firmas: así el resto de la app no se entera del cambio.
interface AuthState {
  user: UserDoc | null;
  userLoading: boolean;
  registerWithEmailAndPassword: (user: UserRegister) => Promise<string | null>;
  loginWithEmailAndPassword: (
    credentials: UserLogin,
  ) => Promise<string | null>;
  logout: () => Promise<string | null>;
}

const NOT_IMPLEMENTED = "TODO: implementar la autenticación con Supabase";

/**
 * TODO(Eddie): autenticación con Supabase Auth.
 *
 * QUÉ SE BUSCA
 *  Que `user` refleje la sesión de Supabase y que registro, login y logout
 *  funcionen. Cuando esto esté listo, `AuthGate` (router/AuthGate.tsx) ya redirige
 *  solo a /login o a / según haya sesión: no hay que tocarlo.
 *
 * LO QUE YA ESTÁ LISTO
 *  - supabase/config.ts           → cliente `supabase`
 *  - supabase/utils/helper.ts     → `getAuthErrorMessage(error)` y `toUserDoc(authUser)`
 *  - REFERENCIA completa          → `git show challenge-08:src/hooks/auth/useAuthState.ts`
 *    (esa versión también sube un avatar: tú no lo necesitas)
 *
 * CÓMO HACERLO
 *  1. Estado: `user` (UserDoc | null) y `userLoading`. `userLoading` debe
 *     ARRANCAR en true: mientras no se sepa si hay sesión, AuthGate muestra el
 *     loader en vez de mandar al login.
 *  2. useEffect con `supabase.auth.onAuthStateChange((_event, session) => ...)`:
 *     guarda `session?.user ? toUserDoc(session.user) : null` y pon
 *     `userLoading` en false. Este listener también se dispara al abrir la app
 *     con una sesión guardada, así que cubre "volver a abrir la app".
 *     Devuelve la limpieza: `subscription.unsubscribe()`.
 *  3. registerWithEmailAndPassword: `supabase.auth.signUp({ email, password,
 *     options: { data: { username } } })`. El `username` queda en
 *     `user_metadata` y `toUserDoc` lo lee de ahí.
 *  4. loginWithEmailAndPassword: `supabase.auth.signInWithPassword({ email, password })`.
 *  5. logout: `supabase.auth.signOut()`.
 *  6. Las tres funciones devuelven `string | null`: null si todo salió bien, o
 *     el mensaje de `getAuthErrorMessage(error)` si falló. useAuthForm muestra
 *     ese texto en un toast.
 *
 * OJO
 *  Si en Supabase NO desactivaste "Confirm email", `signUp` devuelve usuario
 *  pero sin `session`. En ese caso avisa "Confirma tu correo" en vez de
 *  quedarte esperando un ingreso que no va a ocurrir.
 *
 * CÓMO COMPROBARLO
 *  Registrarte → entras a "/" con tu @usuario en el header. Recargar la página
 *  → sigues dentro. Cerrar sesión → vuelves a /login. Contraseña incorrecta →
 *  toast "Correo o contraseña incorrectos".
 */
export default function useAuthState(): AuthState {
  //* States
  const [user] = useState<UserDoc | null>(null);
  //? Provisional en false para que la app abra en /login mientras no esté hecho.
  //? Al implementar el efecto, arráncalo en true.
  const [userLoading] = useState(false);

  //* Functions
  const registerWithEmailAndPassword = async () => NOT_IMPLEMENTED;
  const loginWithEmailAndPassword = async () => NOT_IMPLEMENTED;
  const logout = async () => NOT_IMPLEMENTED;

  return {
    user,
    userLoading,
    registerWithEmailAndPassword,
    loginWithEmailAndPassword,
    logout,
  };
}
