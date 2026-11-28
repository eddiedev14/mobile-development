import { OpenMeteoAPI } from '../api/openMeteo.api';
import { OpenMeteoElevation } from '../interfaces/openMeteo.interface';
import type { Coordenadas } from '../interfaces/report.interface';

export const getElevation = async (coords: Coordenadas): Promise<number> => {
  const { latitud: latitude, longitud: longitude } = coords;

  try {
    const res = await OpenMeteoAPI.get('/elevation', {
      params: {
        latitude,
        longitude,
      },
    });

    const data = res.data as OpenMeteoElevation;
    return data.elevation[0];
  } catch (error) {
    throw new Error('Error consultando la elevación', { cause: error });
  }
};
