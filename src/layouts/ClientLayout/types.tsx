import { Session } from "@/types";
import { ReactNode } from "react";

export interface ClientLayoutProps {
  children: ReactNode;
  session: Session;
}
