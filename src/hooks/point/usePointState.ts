import { useCallback, useRef, useState } from "react";
import { getElevation } from "../../actions/getElevation.action";
import { getWeather } from "../../actions/getWeather.action";
import type {
  Clima,
  Coordenadas,
  ReportError,
} from "../../interfaces/report.interface";
import {
  GeolocationError,
  useGeolocation,
} from "../sensors/useGeolocation";

//? idle: aún no se ha tocado Ubicarme · loading: consultando · ready: punto listo
//? error: falló algo que impide crear el reporte (permiso, ubicación o clima)
export type PointStatus = "idle" | "loading" | "ready" | "error";

export interface PointState {
  coords: Coordenadas | null;
  clima: Clima | null;
  elevacion: number | null;
  status: PointStatus;
  //? Un error de `elevation` NO bloquea el reporte: el status queda en "ready"
  error: ReportError | null;
  //? Ubicarme: lee la posición y consulta clima y elevación de ese punto
  locate: () => Promise<void>;
}

//? Punto del campus donde el usuario está parado, compartido por el mapa
//? (Ubicarme) y por el paso 1 del reporte.
export const usePointState = (): PointState => {
  //* Custom hooks
  const { getCurrentLocation } = useGeolocation();

  //* States
  const [coords, setCoords] = useState<Coordenadas | null>(null);
  const [clima, setClima] = useState<Clima | null>(null);
  const [elevacion, setElevacion] = useState<number | null>(null);
  const [status, setStatus] = useState<PointStatus>("idle");
  const [error, setError] = useState<ReportError | null>(null);

  //? Número de la última llamada a locate(). Si el usuario toca Ubicarme dos
  //? veces seguidas, la respuesta de la primera llega tarde y NO debe pisar a la
  //? segunda: cada llamada compara su número con este antes de guardar nada.
  const lastRequest = useRef(0);

  //* Functions
  const locate = useCallback(async () => {
    const request = ++lastRequest.current;
    const isOutdated = () => request !== lastRequest.current;

    setStatus("loading");
    setError(null);

    // 1. Posición del dispositivo
    let position: Coordenadas;
    try {
      position = await getCurrentLocation();
    } catch (err) {
      if (isOutdated()) return;
      const kind =
        err instanceof GeolocationError && err.reason === "permission"
          ? "permission"
          : "location";
      setStatus("error");
      setError({ kind });
      return;
    }
    if (isOutdated()) return;

    //? Punto nuevo: los datos del punto anterior ya no corresponden
    setCoords(position);
    setClima(null);
    setElevacion(null);

    // 2. Clima y elevación en paralelo (una falla no cancela a la otra)
    const [weather, elevation] = await Promise.allSettled([
      getWeather(position),
      getElevation(position),
    ]);
    if (isOutdated()) return;

    if (weather.status === "fulfilled") setClima(weather.value);
    if (elevation.status === "fulfilled") setElevacion(elevation.value);

    //? El clima es obligatorio para guardar el reporte; la elevación solo se muestra
    if (weather.status === "rejected") {
      console.error("Error consultando el clima:", weather.reason);
      setStatus("error");
      setError({ kind: "weather" });
      return;
    }
    if (elevation.status === "rejected") {
      console.error("Error consultando la elevación:", elevation.reason);
      setError({ kind: "elevation" });
    }
    setStatus("ready");
  }, [getCurrentLocation]);

  return { coords, clima, elevacion, status, error, locate };
};
