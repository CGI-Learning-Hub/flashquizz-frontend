import { ReactNode } from "react";

import { Session } from "@/types";

export interface IClientLayoutProps {
  children: ReactNode;
  session: Session | null;
}
