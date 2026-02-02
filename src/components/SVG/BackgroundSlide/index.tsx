import { FC } from "react";

import { useEnvironment } from "@/providers/EnvironmentProvider";

import { BACKGROUND_COLORS } from "./const";
import { BackgroundSlideProps } from "./types";

export const BackgroundSlide: FC<BackgroundSlideProps> = ({ width }) => {
  const { theme } = useEnvironment();

  const { light, main, dark } = BACKGROUND_COLORS[theme];

  return (
    <svg
      width={width ?? "50%"}
      height="100%"
      viewBox="618 0 585 585"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        top: 0,
        right: 0,
        borderTopRightRadius: "4px",
        borderBottomRightRadius: "4px",
      }}>
      <mask
        id="mask0_1579_2235"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="618"
        y="0"
        width="585"
        height="589">
        <path d="M887.045 0H1203V589H618L887.045 0Z" fill="white" />
      </mask>
      <g mask="url(#mask0_1579_2235)">
        <path d="M887.045 0H1203V589H618L887.045 0Z" fill={dark} />
        <g opacity="0.459207" filter="url(#filter0_f_1579_2235)">
          <path d="M1184.15 354.714V80.3496L687.325 485.803L1184.15 354.714Z" fill="#110B23" />
        </g>
        <path d="M1203 318.116V0L671.809 470.108L1203 318.116Z" fill={main} />
        <g opacity="0.763963" filter="url(#filter1_f_1579_2235)">
          <path d="M912.066 41.9951H1212.36L707.496 459.132L912.066 41.9951Z" fill="#0B0714" fillOpacity="0.316076" />
        </g>
        <path d="M887.045 0H1203L671.809 470.108L887.045 0Z" fill={light} />
      </g>
      <defs>
        <filter
          id="filter0_f_1579_2235"
          x="628.295"
          y="21.3193"
          width="614.886"
          height="523.514"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="29.5151" result="effect1_foregroundBlur_1579_2235" />
        </filter>
        <filter
          id="filter1_f_1579_2235"
          x="639.829"
          y="-25.6721"
          width="640.203"
          height="552.471"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB">
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur stdDeviation="33.8336" result="effect1_foregroundBlur_1579_2235" />
        </filter>
      </defs>
    </svg>
  );
};
