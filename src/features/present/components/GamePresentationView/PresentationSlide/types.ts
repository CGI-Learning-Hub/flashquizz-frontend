import { ReactNode } from "react";

import { IPresentationSlideHeaderProps } from "./PresentationSlideHeader/types";

export interface IPresentationSlideProps {
  component: ReactNode;
  header?: IPresentationSlideHeaderProps;
}
