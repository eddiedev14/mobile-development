import { use } from "react";
import { ReportsContext } from "../../context/ReportsContext";

export const useReports = () => {
  const context = use(ReportsContext);
  if (!context) {
    throw new Error("useReports debe usarse dentro de un ReportsProvider");
  }
  return context;
};
