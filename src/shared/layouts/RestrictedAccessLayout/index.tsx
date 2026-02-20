"use client";

import { useSession } from "next-auth/react";
import { FC } from "react";

import { CustomError } from "@/shared/components/CustomError";

import { IRestrictedAccessLayoutProps } from "./types";

export const RestrictedAccessLayout: FC<IRestrictedAccessLayoutProps> = ({ allowedRoles, children }) => {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return null;
  }

  if (!session || !session.roles.some(role => allowedRoles.includes(role))) {
    return <CustomError titleI18nKey="flashquizz.error.unauthorized.right.title" />;
  }

  return <>{children}</>;
};
