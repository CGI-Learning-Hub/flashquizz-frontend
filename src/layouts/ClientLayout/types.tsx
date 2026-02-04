import { ReactNode } from "react";

import { Session } from "@/types/session";

export interface IClientLayoutProps {
  children: ReactNode;
  session: Session | null;
}
