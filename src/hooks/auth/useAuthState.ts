import { useEffect, useState } from 'react';
import { supabase } from '../../supabase/config';
import type { UserDoc, UserLogin, UserRegister } from '../../interfaces/user.interface';
import { getAuthErrorMessage, toUserDoc } from '../../supabase/utils/helper';

//? Forma que consumen AuthContext, AuthGate, useAuthForm y AppHeader.
//? Mantén estos nombres y firmas: así el resto de la app no se entera del cambio.
interface AuthState {
  user: UserDoc | null;
  userLoading: boolean;
  registerWithEmailAndPassword: (user: UserRegister) => Promise<string | null>;
  loginWithEmailAndPassword: (credentials: UserLogin) => Promise<string | null>;
  logout: () => Promise<string | null>;
}

export default function useAuthState(): AuthState {
  //* States
  const [user, setUser] = useState<UserDoc | null>(null);
  const [userLoading, setUserLoading] = useState(true);

  //* Effects
  // Escucha cambios en el estado de autenticación
  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? toUserDoc(session.user) : null);
      setUserLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  //* Functions
  const registerWithEmailAndPassword = async (user: UserRegister) => {
    const { email, password, username } = user;

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          username,
        },
      },
    });

    return error ? getAuthErrorMessage(error) : null;
  };

  const loginWithEmailAndPassword = async (credentials: UserLogin) => {
    const { error } = await supabase.auth.signInWithPassword(credentials);
    return error ? getAuthErrorMessage(error) : null;
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    return error ? getAuthErrorMessage(error) : null;
  };

  return {
    user,
    userLoading,
    registerWithEmailAndPassword,
    loginWithEmailAndPassword,
    logout,
  };
}
