import { headers } from "next/headers";

import { getResolveProvider } from "@/auth.mapper";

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
  return { logo, headerColor, theme, logoutURL };
}
