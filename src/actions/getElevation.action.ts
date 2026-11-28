import type { Coordenadas } from "../interfaces/report.interface";

/**
 * TODO(Eddie): consultar la elevación del terreno en Open-Meteo.
 *
 * QUÉ SE BUSCA
 *  Dado un punto (latitud/longitud) devolver su altura sobre el nivel del mar, en
 *  metros. No se guarda en la tabla: solo se muestra en el detalle del reporte.
 *
 * CÓMO HACERLO
 *  1. GET https://api.open-meteo.com/v1/elevation?latitude=<lat>&longitude=<lng>
 *  2. Revisa `response.ok` (fetch no lanza error con un 4xx/5xx).
 *  3. La respuesta es { elevation: number[] }: un valor por cada coordenada que
 *     pediste. Como pides una sola, toma el primero.
 *  4. Si algo falla o `elevation` viene vacío: LANZA un Error. `usePointState.locate()`
 *     lo captura; una falla aquí no bloquea el reporte, solo se avisa.
 *
 * CÓMO COMPROBARLO
 *  Cali (3.4516, -76.532) está a unos 1000 m. Prueba con la red apagada: debe lanzar.
 */
export const getElevation = async (coords: Coordenadas): Promise<number> => {
  console.warn("getElevation sin implementar", coords);
  throw new Error("TODO: implementar getElevation");
};
