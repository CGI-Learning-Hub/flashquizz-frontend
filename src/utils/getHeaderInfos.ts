import { headers } from "next/headers";

import { getResolveProvider } from "@/auth.mapper";

export function getHeaderInfos() {
  const headersList = headers();
  const host = headersList.get("host");

  let logo;
  let headerColor;
  if (host) {
    const provider = getResolveProvider(host);
    if (provider) {
      const logoKey = `${provider.toUpperCase()}_LOGO`;
      const colorKey = `${provider.toUpperCase()}_HEADER_COLOR`;
      logo = process.env[logoKey];
      headerColor = process.env[colorKey];
    }
  }
  return { logo, headerColor };
}
