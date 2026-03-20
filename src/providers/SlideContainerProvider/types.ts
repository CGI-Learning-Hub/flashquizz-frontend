import { ReactNode } from "react";

export interface SlideContainerContextValue {
  contentWidth: number | null;
  contentHeight: number | null;
  style: { width: string; height: string };
  cqwToPx: (cqw: number) => number;
}

export interface SlideContainerProviderProps {
  children: ReactNode;
  aspectRatio?: number;
  HeaderComponent?: ReactNode;
  alignItems?: string;
}
