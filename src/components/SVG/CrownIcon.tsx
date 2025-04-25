import { FC } from "react";

import { CustomSVGProps } from "./types";

export const CrownIcon: FC<CustomSVGProps> = ({ color = "#F1C40F", width = 29, height = 27, ...props }) => {
  return (
    <svg width={width} height={height} viewBox="0 0 29 27" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      <path
        d="M3.22222 20.3364L0 2.46143L8.86111 10.5864L14.5 0.836426L20.1389 10.5864L29 2.46143L25.7778 20.3364H3.22222ZM25.7778 25.2114C25.7778 26.1864 25.1333 26.8364 24.1667 26.8364H4.83333C3.86667 26.8364 3.22222 26.1864 3.22222 25.2114V23.5864H25.7778V25.2114Z"
        fill={color}
      />
    </svg>
  );
};
