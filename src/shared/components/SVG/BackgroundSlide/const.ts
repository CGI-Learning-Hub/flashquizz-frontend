import { Theme } from "@/shared/types/theme";

import { BackgroundColor } from "./types";

export const BACKGROUND_COLORS: Record<Theme, BackgroundColor> = {
  campus: {
    light: "#1554CD",
    main: "#1444A0",
    dark: "#0E3174",
  },
  cd77: {
    light: "#2A73C1",
    main: "#004998",
    dark: "#003268",
  },
  crna: {
    light: "#FB033F",
    main: "#E20037",
    dark: "#BA0632",
  },
  default: {
    light: "#664DB8",
    main: "#4D32A3",
    dark: "#431393",
  },
  // eslint-disable-next-line @typescript-eslint/naming-convention
  "ent-default": {
    light: "#55BDE6",
    main: "#2A9CC8",
    dark: "#0E759C",
  },
  //wrong values
  ent1D: {
    light: "#55BDE6",
    main: "#2A9CC8",
    dark: "#0E759C",
  },
  imt: {
    light: "#52B3F4",
    main: "#3498DB",
    dark: "#3986B9",
  },
};
