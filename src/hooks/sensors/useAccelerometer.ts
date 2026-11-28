import { useCallback, useEffect, useRef, useState } from "react";
import { Capacitor, type PluginListenerHandle } from "@capacitor/core";
import { Motion } from "@capacitor/motion";
import type { Acelerometro } from "../../interfaces/report.interface";

const CAPTURE_MS = 3_000; // el enunciado pide mostrar los valores 3 segundos

//? SOLO desarrollo: un navegador de escritorio no tiene acelerómetro. Si en
//? desarrollo no llega ningún evento real en este tiempo se simulan valores
//? para poder probar la pantalla. En el celular (nativo) y en producción no se usa.
const SIMULATION_AFTER_MS = 500;
const SIMULATE_WHEN_MISSING =
  import.meta.env.DEV && !Capacitor.isNativePlatform();

const GRAVITY = 9.81; // m/s²
const randomAround = (center: number, spread: number) =>
  center + (Math.random() * 2 - 1) * spread;

export const useAccelerometer = () => {
  //* States
  //? Lo que se muestra en pantalla: cambia con cada lectura
  const [reading, setReading] = useState<Acelerometro | null>(null);
  //? La última muestra válida de la captura terminada (la que se guarda en el reporte)
  const [sample, setSample] = useState<Acelerometro | null>(null);
  const [isCapturing, setIsCapturing] = useState(false);
  //? true si la última captura terminó sin recibir ninguna lectura válida
  const [noReading, setNoReading] = useState(false);

  //? Función que termina la captura en curso (null si no hay ninguna)
  const finishCapture = useRef<(() => void) | null>(null);

  //* Functions
  //? Escucha el acelerómetro durante CAPTURE_MS, muestra los valores en vivo,
  //? guarda la última muestra válida y deja de escuchar al terminar.
  const capture = useCallback(async () => {
    if (finishCapture.current) return; // ya hay una captura en curso

    setIsCapturing(true);
    setSample(null);
    setReading(null);
    setNoReading(false);

    let lastValid: Acelerometro | null = null;
    let finished = false;
    let listener: PluginListenerHandle | null = null;
    let simulation: ReturnType<typeof setInterval> | undefined;

    const onValue = (value: Acelerometro) => {
      lastValid = value;
      setReading(value);
    };

    const finish = () => {
      if (finished) return;
      finished = true;
      clearTimeout(endTimer);
      clearTimeout(simulationStart);
      clearInterval(simulation);
      listener?.remove().catch(() => {});
      finishCapture.current = null;
      setIsCapturing(false);
      setSample(lastValid);
      setNoReading(lastValid === null);
    };

    const endTimer = setTimeout(finish, CAPTURE_MS);
    const simulationStart = setTimeout(() => {
      if (!SIMULATE_WHEN_MISSING || lastValid) return;
      simulation = setInterval(
        () =>
          onValue({
            x: randomAround(0, 1),
            y: randomAround(0, 1),
            z: randomAround(GRAVITY, 0.5),
          }),
        100,
      );
    }, SIMULATION_AFTER_MS);
    finishCapture.current = finish;

    try {
      const handle = await Motion.addListener("accel", (event) => {
        const { x, y, z } = event.accelerationIncludingGravity;
        //? Algunos navegadores emiten el evento con valores nulos: no es una muestra válida
        if ([x, y, z].every(Number.isFinite)) onValue({ x, y, z });
      });

      //? La captura pudo terminar (o el componente desmontarse) mientras se esperaba
      if (finished) handle.remove().catch(() => {});
      else listener = handle;
    } catch {
      //? Sin permiso o sin sensor: termina sin muestra (sample queda en null)
      finish();
    }
  }, []);

  //? Borra la muestra guardada (al empezar un reporte nuevo)
  const reset = useCallback(() => {
    setSample(null);
    setReading(null);
    setNoReading(false);
  }, []);

  //* Effects
  //? Si el componente se desmonta a mitad de la captura, deja de escuchar
  useEffect(() => () => finishCapture.current?.(), []);

  return { reading, sample, isCapturing, noReading, capture, reset };
};
