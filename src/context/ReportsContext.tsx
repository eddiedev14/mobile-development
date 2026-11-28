/* eslint-disable react-refresh/only-export-components */
import { createContext, type ReactNode } from "react";
import { useReportsState } from "../hooks/reports/useReportsState";

interface IProvider {
  children: ReactNode;
}

export const ReportsContext = createContext<ReturnType<
  typeof useReportsState
> | null>(null);

export const ReportsProvider = ({ children }: IProvider) => {
  const reportsState = useReportsState();

  return (
    <ReportsContext.Provider value={reportsState}>
      {children}
    </ReportsContext.Provider>
  );
};
