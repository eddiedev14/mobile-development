import type { Clima, Coordenadas } from "../../interfaces/report.interface";

interface Props {
  coords: Coordenadas;
  clima: Clima | null;
  elevacion: number | null;
}

//? Datos del punto donde está el usuario: coordenadas, clima y elevación
const PointSummary = ({ coords, clima, elevacion }: Props) => {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-sm">
      <dt className="font-light opacity-70">Coordenadas</dt>
      <dd className="font-medium">
        {coords.latitud.toFixed(5)}, {coords.longitud.toFixed(5)}
      </dd>

      <dt className="font-light opacity-70">Temperatura</dt>
      <dd className="font-medium">
        {clima ? `${clima.temperatura_c} °C` : "—"}
      </dd>

      <dt className="font-light opacity-70">Humedad</dt>
      <dd className="font-medium">
        {clima ? `${clima.humedad_pct} %` : "—"}
      </dd>

      <dt className="font-light opacity-70">Elevación</dt>
      <dd className="font-medium">
        {elevacion !== null ? `${Math.round(elevacion)} m` : "—"}
      </dd>
    </dl>
  );
};

export default PointSummary;
