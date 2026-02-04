import { ReactNode } from "react";

import { Session } from "@/types/session";

export interface ISessionLayoutProps {
  session: Session | null;
  children: ReactNode;
}
