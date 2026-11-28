import { useEffect, useState } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import { getElevation } from "../../actions/getElevation.action";
import { CATEGORY_COLORS } from "../../constants/report.constant";
import type { Coordenadas, Reporte } from "../../interfaces/report.interface";
import type { SupabaseRow } from "../../supabase/types/supabase.types";

//? Cali: el mapa abre aquí hasta que el usuario toque Ubicarme
const DEFAULT_CENTER: [number, number] = [3.4516, -76.532];
const DEFAULT_ZOOM = 16;
const POINT_ZOOM = 18;

interface Props {
  reportes: SupabaseRow<Reporte>[];
  //? Punto obtenido con Ubicarme (marcador temporal)
  point: Coordenadas | null;
}

//? Efectos que necesitan la instancia del mapa (por eso es un hijo de MapContainer)
const MapEffects = ({ point }: { point: Coordenadas | null }) => {
  const map = useMap();

  //? Dentro de IonTabs el contenedor puede cambiar de tamaño después de montarse
  //? (transición de página): sin esto Leaflet deja el mapa en blanco o cortado
  useEffect(() => {
    const observer = new ResizeObserver(() => map.invalidateSize());
    observer.observe(map.getContainer());
    return () => observer.disconnect();
  }, [map]);

  //? Cada Ubicarme crea un objeto `point` nuevo, así que recentra aunque el
  //? usuario haya movido el mapa y las coordenadas no hayan cambiado
  useEffect(() => {
    if (point) map.setView([point.latitud, point.longitud], POINT_ZOOM);
  }, [map, point]);

  return null;
};

//? Contenido del popup de un reporte. Solo existe mientras el popup está abierto,
//? así que la elevación (que no se guarda en la tabla) se consulta al tocar el marcador.
const ReportPopup = ({ reporte }: { reporte: SupabaseRow<Reporte> }) => {
  const [elevacion, setElevacion] = useState<number | null>(null);
  const [elevacionFailed, setElevacionFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    getElevation({ latitud: reporte.latitud, longitud: reporte.longitud })
      .then((value) => !cancelled && setElevacion(value))
      .catch(() => !cancelled && setElevacionFailed(true));
    return () => {
      cancelled = true;
    };
  }, [reporte.latitud, reporte.longitud]);

  const elevacionText = elevacionFailed
    ? "No disponible"
    : elevacion === null
      ? "Consultando…"
      : `${Math.round(elevacion)} m`;

  return (
    <div className="text-sm min-w-44">
      <p className="font-semibold">{reporte.categoria}</p>
      <p className="mt-1">{reporte.descripcion}</p>
      <p className="mt-2 text-xs opacity-70">
        {new Date(reporte.created_at).toLocaleString("es-CO", {
          dateStyle: "medium",
          timeStyle: "short",
        })}
      </p>
      <p className="text-xs opacity-70">
        {reporte.temperatura_c} °C · {reporte.humedad_pct} % · {elevacionText}
      </p>
    </div>
  );
};

export const ReportsMap = ({ reportes, point }: Props) => {
  return (
    <MapContainer
      center={DEFAULT_CENTER}
      zoom={DEFAULT_ZOOM}
      className="map-container"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* CircleMarker evita el problema de los íconos por defecto de Leaflet con Vite */}
      {reportes.map((reporte) => (
        <CircleMarker
          key={reporte.id}
          center={[reporte.latitud, reporte.longitud]}
          radius={9}
          pathOptions={{
            color: CATEGORY_COLORS[reporte.categoria],
            fillOpacity: 0.8,
          }}
        >
          <Popup>
            <ReportPopup reporte={reporte} />
          </Popup>
        </CircleMarker>
      ))}

      {/* Marcador temporal: dónde está el usuario ahora */}
      {point && (
        <CircleMarker
          center={[point.latitud, point.longitud]}
          radius={7}
          pathOptions={{ color: "#ffffff", weight: 3, fillColor: "#0ea5e9", fillOpacity: 1 }}
        />
      )}

      <MapEffects point={point} />
    </MapContainer>
  );
};
