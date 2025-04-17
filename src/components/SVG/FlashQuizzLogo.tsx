import { FC } from "react";

import { FlashQuizzLogoProps } from "./types";

export const FlashQuizzLogo: FC<FlashQuizzLogoProps> = ({ width, height, onClick, color }) => {
  const gradientId = crypto.randomUUID();
  const gradient1Id = crypto.randomUUID();
  const gradient2Id = crypto.randomUUID();
  const gradient3Id = crypto.randomUUID();

  return (
    <svg
      width={width ?? "100%"}
      height={height ?? "100%"}
      viewBox="0 0 33.047546 24.272697"
      version="1.1"
      id="svg1"
      onClick={onClick}
      xmlns="http://www.w3.org/2000/svg"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      style={{ cursor: onClick ? "pointer" : "default" }}>
      <defs>
        <linearGradient
          gradientTransform="translate(-72.7671,-38.803351)"
          gradientUnits="userSpaceOnUse"
          y2="119.20221"
          x2="134.38963"
          y1="119.20221"
          x1="111.71084"
          id={gradient1Id}
          xlinkHref={`#${gradientId}`}
        />
        <linearGradient id={gradientId}>
          <stop id="stop977" offset="0" style={{ stopColor: color ? color : "#4d32a3", stopOpacity: 1 }} />
          <stop id="stop979" offset="1" style={{ stopColor: color ? color : "#ecbe30", stopOpacity: 1 }} />
        </linearGradient>
        <linearGradient
          gradientTransform="translate(-72.7671,-39.332518)"
          gradientUnits="userSpaceOnUse"
          y2="110.93227"
          x2="110.06873"
          y1="110.93227"
          x1="103.71479"
          id={gradient2Id}
          xlinkHref={`#${gradientId}`}
        />
        <linearGradient
          gradientTransform="translate(-72.7671,-39.332518)"
          gradientUnits="userSpaceOnUse"
          y2="114.28865"
          x2="107.69604"
          y1="114.28865"
          x1="101.3421"
          id={gradient3Id}
          xlinkHref={`#${gradientId}`}
        />
      </defs>

      <g transform="translate(-28.574999,-68.2625)">
        <path
          id="path923-9-8-6-9"
          d="m 40.974794,77.71363 c 0,-2.86478 -0.43604,-5.38803 3.14999,-6.85249 1.23959,-0.50623 10.60186,-0.59864 15.49776,-0.59864 m -18.63275,13.88914 c 0,3.3665 2.04576,8.29323 4.69703,5.64196 0.62739,-0.62739 -1.49881,-13.88064 8.76339,-12.94487"
          style={{
            fill: "none",
            stroke: `url(#${gradient1Id})`,
            strokeWidth: 4,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }}
        />
        <path
          style={{
            fill: "none",
            stroke: `url(#${gradient2Id})`,
            strokeWidth: 2.31348,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }}
          d="m 32.104434,71.59974 h 4.04046"
        />
        <path
          id="path927-2-1-0-3"
          d="m 29.731739,74.95612 h 4.040465"
          style={{
            fill: "none",
            stroke: `url(#${gradient3Id})`,
            strokeWidth: 2.31348,
            strokeLinecap: "round",
            strokeLinejoin: "round",
          }}
        />
      </g>
    </svg>
  );
};
