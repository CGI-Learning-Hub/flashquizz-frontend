import { ReactNode } from "react";

import { Session } from "@/shared/types/session";

export interface ISessionLayoutProps {
  session: Session | null;
  children: ReactNode;
}
