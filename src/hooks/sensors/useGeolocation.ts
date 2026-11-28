import { useCallback, useState } from "react";
import type { PermissionState } from "@capacitor/core";
import { Geolocation } from "@capacitor/geolocation";
import type { Coordenadas } from "../../interfaces/report.interface";

//? Por qué falló la lectura: el usuario negó el permiso o no se pudo leer la
//? posición (GPS apagado, sin señal, tiempo agotado)
export class GeolocationError extends Error {
  readonly reason: "permission" | "unavailable";

  constructor(reason: "permission" | "unavailable", message: string) {
    super(message);
    this.reason = reason;
  }
}

//? En nativo el permiso negado llega como mensaje de texto; en web como
//? GeolocationPositionError con code 1 (PERMISSION_DENIED)
const isPermissionDenied = (error: unknown): boolean => {
  if (typeof error === "object" && error !== null) {
    if ("code" in error && error.code === 1) return true;
    if ("message" in error && typeof error.message === "string") {
      return /denied|permission/i.test(error.message);
    }
  }
  return false;
};

export const useGeolocation = () => {
  //* States
  const [permission, setPermission] = useState<PermissionState | null>(null);

  //* Functions
  //? Pide el permiso y devuelve el estado resultante
  const requestPermissions = useCallback(async (): Promise<PermissionState> => {
    try {
      const { location } = await Geolocation.requestPermissions();
      setPermission(location);
      return location;
    } catch {
      //? En web no existe requestPermissions: el navegador pregunta al leer la posición
      return "prompt";
    }
  }, []);

  //? Lee la posición actual una sola vez. Lanza GeolocationError si no se pudo.
  const getCurrentLocation = useCallback(async (): Promise<Coordenadas> => {
    if ((await requestPermissions()) === "denied") {
      throw new GeolocationError("permission", "Permiso de ubicación denegado");
    }

    try {
      const { coords } = await Geolocation.getCurrentPosition({
        enableHighAccuracy: true,
        timeout: 15_000,
      });
      setPermission("granted");
      return { latitud: coords.latitude, longitud: coords.longitude };
    } catch (error) {
      if (isPermissionDenied(error)) {
        setPermission("denied");
        throw new GeolocationError(
          "permission",
          "Permiso de ubicación denegado",
        );
      }
      throw new GeolocationError(
        "unavailable",
        "No se pudo obtener la ubicación",
      );
    }
  }, [requestPermissions]);

  return { permission, getCurrentLocation };
};
