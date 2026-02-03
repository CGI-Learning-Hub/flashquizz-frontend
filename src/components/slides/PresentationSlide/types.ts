import { ReactNode } from "react";

import { IPresentationSlideHeaderProps } from "@/components/headers/PresentationSlideHeader/types";

export interface IPresentationSlideProps {
  component: ReactNode;
  header?: IPresentationSlideHeaderProps;
}
