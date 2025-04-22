import { ReactNode, createContext, useContext } from "react";

import { IEnvironment } from "./types";

const EnvironmentContext = createContext<IEnvironment | null>(null);

export const EnvironmentProvider = ({ children, environment }: { children: ReactNode; environment: IEnvironment }) => {
  return <EnvironmentContext.Provider value={environment}>{children}</EnvironmentContext.Provider>;
};

export const useEnvironment = () => {
  const context = useContext(EnvironmentContext);
  if (!context) {
    throw new Error("useEnvironment must be used within an EnvironmentProvider");
  }
  return context;
};
