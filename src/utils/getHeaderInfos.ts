import { headers } from "next/headers";

import { getResolveProvider } from "@/auth.mapper";

export function getHeaderInfos() {
  const headersList = headers();
  const host = headersList.get("host");

  if (!host) return { logo: null, headerColor: null };

  const provider = getResolveProvider(host);
  if (!provider) return { logo: null, headerColor: null };

  const logo = process.env[`${provider.toUpperCase()}_LOGO`] || null;
  const headerColor = process.env[`${provider.toUpperCase()}_HEADER_COLOR`] || null;
  return { logo, headerColor };
}
