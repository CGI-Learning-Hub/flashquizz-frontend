"use client";

import { ReactNode } from "react";

import { EnvironmentProvider } from "@/shared/providers/EnvironmentProvider";

import { IEnvironment } from "./types";

interface IEnvironmentWrapperProps {
  children: ReactNode;
  environment: IEnvironment;
}

export const EnvironmentWrapper = ({ children, environment }: IEnvironmentWrapperProps) => {
  return <EnvironmentProvider environment={environment}>{children}</EnvironmentProvider>;
};
