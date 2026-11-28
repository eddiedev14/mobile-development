import { REPORT_CATEGORIES } from '../constants/report.constant';
import type { NuevoReporte, ReportCategory, ReporteDraft } from '../interfaces/report.interface';

const isValidString = (value?: string) => value && value.trim().length !== 0;
const isValidNumber = (value?: number) => typeof value === 'number' && Number.isFinite(value);
const isValidCategory = (category?: ReportCategory) => category && REPORT_CATEGORIES.includes(category);

export const isReportComplete = (draft: ReporteDraft): draft is NuevoReporte => {
  const { categoria, descripcion, latitud, longitud, accel_x, accel_y, accel_z, temperatura_c, humedad_pct } = draft;

  if (!isValidString(categoria) || !isValidCategory(categoria)) return false;
  if (!isValidString(descripcion)) return false;
  if (!isValidNumber(latitud) || !isValidNumber(longitud)) return false;
  if (!isValidNumber(accel_x) || !isValidNumber(accel_y) || !isValidNumber(accel_z)) return false;
  if (!isValidNumber(temperatura_c) || !isValidNumber(humedad_pct)) return false;

  return true;
};
