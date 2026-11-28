import { use } from "react";
import { PointContext } from "../../context/PointContext";

export const usePoint = () => {
  const context = use(PointContext);
  if (!context) {
    throw new Error("usePoint debe usarse dentro de un PointProvider");
  }
  return context;
};
