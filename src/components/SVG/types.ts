import { FC, SVGAttributes } from "react";

export type CustomSVGProps = SVGAttributes<SVGSVGElement>;
export type SVGComponent = FC<CustomSVGProps>;
export type SVGProp = { component: SVGComponent; props?: CustomSVGProps };

export type FlashQuizzLogoProps = {
  width?: string | number;
  height?: string | number;
  onClick?: () => void;
  color?: string;
};
