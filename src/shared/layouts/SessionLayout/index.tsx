"use client";

import { SessionProvider } from "next-auth/react";

import { ISessionLayoutProps } from "./types";

export const SessionLayout = ({ session, children }: ISessionLayoutProps) => {
  return <SessionProvider session={session}>{children}</SessionProvider>;
};
