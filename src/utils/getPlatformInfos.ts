import { headers } from "next/headers";

import { getResolveProvider } from "@/auth.mapper";
import { COLOR_PALETTE_VALUES, ColorPalette } from "@/core/enum/colorPalette";

const parsePalette = (value: string | null): string[] | null => (value ? value.split(",").map(c => c.trim()) : null);

export async function getPlatformInfos() {
  const headersList = await headers();
  const host = headersList.get("host");

  if (!host) return { logo: null, headerColor: null };

  const provider = getResolveProvider(host);
  if (!provider) return { logo: null, headerColor: null };

  const logo = process.env[`${provider.toUpperCase()}_LOGO`] || null;
  const headerColor = process.env[`${provider.toUpperCase()}_HEADER_COLOR`] || null;
  const theme = process.env[`${provider.toUpperCase()}_THEME`] || null;
  const logoutURL = process.env[`${provider.toUpperCase()}_LOGOUT_URL`] || null;

  const colorPaletteValues: Record<ColorPalette, string[]> = {
    [ColorPalette.PALETTE_1]:
      parsePalette(process.env[`${provider.toUpperCase()}_PALETTE_1`] ?? null) ??
      COLOR_PALETTE_VALUES[ColorPalette.PALETTE_1],
    [ColorPalette.PALETTE_2]:
      parsePalette(process.env[`${provider.toUpperCase()}_PALETTE_2`] ?? null) ??
      COLOR_PALETTE_VALUES[ColorPalette.PALETTE_2],
    [ColorPalette.PALETTE_3]:
      parsePalette(process.env[`${provider.toUpperCase()}_PALETTE_3`] ?? null) ??
      COLOR_PALETTE_VALUES[ColorPalette.PALETTE_3],
    [ColorPalette.PALETTE_4]:
      parsePalette(process.env[`${provider.toUpperCase()}_PALETTE_4`] ?? null) ??
      COLOR_PALETTE_VALUES[ColorPalette.PALETTE_4],
  };
  return { logo, headerColor, theme, logoutURL, colorPaletteValues };
}
