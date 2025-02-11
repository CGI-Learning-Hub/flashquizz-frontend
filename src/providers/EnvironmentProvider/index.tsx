import { ReactNode, createContext, useContext } from "react";

import { Environment } from "./types";

const EnvironmentContext = createContext<Environment | null>(null);

export const EnvironmentProvider = ({ children, environment }: { children: ReactNode; environment: Environment }) => {
  return <EnvironmentContext.Provider value={environment}>{children}</EnvironmentContext.Provider>;
};

export const useEnvironment = () => {
  const context = useContext(EnvironmentContext);
  if (!context) {
    throw new Error("useEnvironment must be used within an EnvironmentProvider");
  }
  return context;
};
