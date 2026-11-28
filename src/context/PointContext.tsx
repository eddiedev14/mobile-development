/* eslint-disable react-refresh/only-export-components */
import { createContext, type ReactNode } from "react";
import { usePointState } from "../hooks/point/usePointState";

interface IProvider {
  children: ReactNode;
}

export const PointContext = createContext<ReturnType<
  typeof usePointState
> | null>(null);

export const PointProvider = ({ children }: IProvider) => {
  const pointState = usePointState();

  return (
    <PointContext.Provider value={pointState}>{children}</PointContext.Provider>
  );
};
