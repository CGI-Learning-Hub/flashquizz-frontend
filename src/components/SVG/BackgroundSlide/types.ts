import { CSSProperties } from "react";

export type BackgroundColor = {
  light: string;
  main: string;
  dark: string;
};

export type BackgroundSlideProps = {
  style?: CSSProperties;
  width?: string;
};
