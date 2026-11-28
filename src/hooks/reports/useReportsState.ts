import { useSupabaseTable } from '../../supabase/hooks/useSupabaseTable';
import { useAuth } from '../auth/useAuth';
import type { SupabaseRow } from '../../supabase/types/supabase.types';
import type { NuevoReporte, Reporte } from '../../interfaces/report.interface';

export interface ReportsState {
  reportes: SupabaseRow<Reporte>[];
  isPending: boolean;
  error: string | null;
  saveReport: (nuevo: NuevoReporte) => Promise<string | null>;
}

export const useReportsState = (): ReportsState => {
  const { user } = useAuth();
  const {
    results: reportes,
    isPending,
    error,
    add,
  } = useSupabaseTable<Reporte, NuevoReporte>('reportes', {
    enabled: !!user,
    orderBy: {
      column: 'created_at',
      ascending: false,
    },
    realtime: true,
  });

  const saveReport = async (nuevo: NuevoReporte) => {
    return await add(nuevo);
  };

  return {
    reportes,
    isPending,
    error,
    saveReport,
  };
};
