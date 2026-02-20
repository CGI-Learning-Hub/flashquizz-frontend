import { ReactNode } from "react";

import { Session } from "@/shared/types/session";

export interface IClientLayoutProps {
  children: ReactNode;
  session: Session | null;
}
