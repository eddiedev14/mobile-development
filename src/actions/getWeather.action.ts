import type { Clima, Coordenadas } from "../interfaces/report.interface";

/**
 * TODO(Eddie): consultar el clima del punto en Open-Meteo.
 *
 * QUÉ SE BUSCA
 *  Dado un punto (latitud/longitud) devolver la temperatura en °C y la humedad
 *  relativa en % que hay ahora mismo en ese lugar.
 *
 * CÓMO HACERLO
 *  1. GET https://api.open-meteo.com/v1/forecast
 *       ?latitude=<lat>&longitude=<lng>
 *       &current=temperature_2m,relative_humidity_2m
 *     (arma la URL con URLSearchParams en vez de concatenar strings).
 *  2. Revisa `response.ok`: fetch NO lanza error con un 4xx/5xx, tienes que hacerlo tú.
 *  3. La respuesta trae `current.temperature_2m` y `current.relative_humidity_2m`.
 *     Mapéalos a `Clima` ({ temperatura_c, humedad_pct }).
 *  4. Si la red falla, la respuesta no es ok o falta algún campo: LANZA un Error.
 *     `usePointState.locate()` ya lo captura y lo convierte en el mensaje
 *     "No se pudo consultar el clima" con el botón Reintentar.
 *
 * CÓMO COMPROBARLO
 *  Con las coordenadas de ejemplo del enunciado (3.4516, -76.532, Cali) debe
 *  devolver números razonables. Prueba también con el wifi apagado: debe lanzar.
 */
export const getWeather = async (coords: Coordenadas): Promise<Clima> => {
  console.warn("getWeather sin implementar", coords);
  throw new Error("TODO: implementar getWeather");
};
