//? Una fila de cualquier tabla: la forma `T` más el `id` que genera la base de datos
export type SupabaseRow<T> = T & {
  id: string;
};
