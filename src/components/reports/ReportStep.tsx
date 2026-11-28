import type { ReactNode } from "react";

interface Props {
  number: number;
  title: string;
  //? Paso ya completado: el número se pinta de verde
  done: boolean;
  //? Paso bloqueado hasta completar el anterior
  locked: boolean;
  children: ReactNode;
}

//? Un paso del reporte: número + título + contenido
const ReportStep = ({ number, title, done, locked, children }: Props) => {
  return (
    <section
      className={`p-4 rounded-xl border border-(--ion-color-medium-tint) ${
        locked ? "opacity-50 pointer-events-none" : ""
      }`}
      aria-disabled={locked}
    >
      <header className="flex items-center gap-3 mb-3">
        <span
          className={`size-7 rounded-full flex items-center justify-center text-sm font-semibold ${
            done
              ? "bg-(--ion-color-primary) text-white"
              : "border border-(--ion-color-medium)"
          }`}
        >
          {number}
        </span>
        <h2 className="text-lg font-semibold">{title}</h2>
      </header>

      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
};

export default ReportStep;
