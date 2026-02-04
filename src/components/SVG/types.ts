import { SVGAttributes } from "react";

export type CustomSVGProps = SVGAttributes<SVGSVGElement>;

export type FlashQuizzLogoProps = {
  width?: string | number;
  height?: string | number;
  onClick?: () => void;
  color?: string;
};
