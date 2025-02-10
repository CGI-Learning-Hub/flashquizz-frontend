import { Metadata } from "next";
import { headers } from "next/headers";

import { getResolveProvider } from "@/auth.mapper";
import { HomePage } from "@/containers/HomePage";
import { QuizzActionBarContainer } from "@/containers/QuizzActionBarContainer";
import { METATITLE } from "@/core/const";

export const metadata: Metadata = {
  title: `${METATITLE}`,
};

// Server component
function getHeaderInfos() {
  const headersList = headers();
  const host = headersList.get("host");

  let logo = null;
  let headerColor = null;
  if (host) {
    const provider = getResolveProvider(host);
    if (provider) {
      const logoKey = `${provider.toUpperCase()}_LOGO`;
      const colorKey = `${provider.toUpperCase()}_HEADER_COLOR`;
      logo = process.env[logoKey] || null;
      headerColor = process.env[colorKey] || null;
    }
  }
  return { logo, headerColor };
}

export default function Home() {
  const { logo, headerColor } = getHeaderInfos();
  return (
    <>
      <HomePage logo={logo ?? undefined} headerColor={headerColor ?? undefined} />
      <QuizzActionBarContainer />
    </>
  );
}
