"use client";

import dynamic from "next/dynamic";

import { IClientLayoutProps } from "./types";

const ClientLayout = dynamic(() => import("./ClientLayout"), { ssr: false });

const ClientLayoutDynamic = ({ session, children }: IClientLayoutProps) => {
  return <ClientLayout session={session}>{children}</ClientLayout>;
};

export default ClientLayoutDynamic;
