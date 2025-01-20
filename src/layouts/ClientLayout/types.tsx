import { ReactNode } from "react";

import { Session } from "@/types";

export interface ClientLayoutProps {
  children: ReactNode;
  session: Session;
}

export type Theme = "default" | "campus" | "crna" | "imt";
