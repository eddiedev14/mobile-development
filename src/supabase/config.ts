import { createClient } from "@supabase/supabase-js";

//? Las llaves viven en .env (VITE_SUPABASE_URL y VITE_SUPABASE_KEY). Se leen en
//? el cliente, por eso SOLO va la llave pública (anon/publishable): la
//? seguridad real la dan las policies RLS de la base de datos.
const { VITE_SUPABASE_URL, VITE_SUPABASE_KEY } = import.meta.env;

export const supabase = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_KEY);
