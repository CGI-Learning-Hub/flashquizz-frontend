"use client";

import { ReactNode } from "react";

import { EnvironmentProvider } from "@/providers/EnvironmentProvider";

import { Environment } from "./types";

interface EnvironmentWrapperProps {
  children: ReactNode;
  environment: Environment;
}

export const EnvironmentWrapper = ({ children, environment }: EnvironmentWrapperProps) => {
  return <EnvironmentProvider environment={environment}>{children}</EnvironmentProvider>;
};
