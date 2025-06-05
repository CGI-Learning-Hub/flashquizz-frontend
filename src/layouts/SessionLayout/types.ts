import { ReactNode } from "react";

import { Session } from "@/types";

export interface ISessionLayoutProps {
  session: Session | null;
  children: ReactNode;
}
