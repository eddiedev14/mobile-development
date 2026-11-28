import { OpenMeteoAPI } from '../api/openMeteo.api';
import { OpenMeteoWeather } from '../interfaces/openMeteo.interface';
import type { Clima, Coordenadas } from '../interfaces/report.interface';

export const getWeather = async (coords: Coordenadas): Promise<Clima> => {
  const { latitud: latitude, longitud: longitude } = coords;

  try {
    const res = await OpenMeteoAPI.get('/forecast', {
      params: {
        latitude,
        longitude,
        current: 'temperature_2m,relative_humidity_2m',
      },
    });

    const data = res.data as OpenMeteoWeather;
    const clima: Clima = {
      temperatura_c: data.current.temperature_2m,
      humedad_pct: data.current.relative_humidity_2m,
    };

    return clima;
  } catch (error) {
    throw new Error('Error consultando el clima', { cause: error });
  }
};
