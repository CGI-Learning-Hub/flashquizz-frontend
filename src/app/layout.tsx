import type { Viewport } from "next";
import { getServerSession } from "next-auth";
import { Inter } from "next/font/google";
import { headers } from "next/headers";
import { ReactNode } from "react";

import { authOptions } from "@/auth.config";
import { Theme } from "@/core/types";
import { ClientLayout } from "@/layouts/ClientLayout";
import { SessionLayout } from "@/layouts/SessionLayout";
import { EnvironmentWrapper } from "@/providers/EnvironmentProvider/EnvironmentWrapper";
import { IEnvironment } from "@/providers/EnvironmentProvider/types";
import { Session } from "@/types/session";
import { getPlatformInfos } from "@/utils/getPlatformInfos";

const inter = Inter({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const headersList = headers();
  const locale = headersList.get("x-default-locale") ?? "fr";
  const session: Session | null = await getServerSession(authOptions);
  const { logo, headerColor, theme, logoutURL } = getPlatformInfos();

  const environment: IEnvironment = {
    theme: theme as Theme,
    maxSizeFile: process.env.NEXT_PUBLIC_LIMIT_MAX_SIZE_FILE ?? "100000000",
    transitionTime: process.env.NEXT_PUBLIC_TRANSITION_TIME ?? "3",
    logo,
    headerColor,
    logoutURL,
    apiServerWs: process.env.NEXT_PUBLIC_API_SERVER_WS,
    keycloakIssuer: process.env[`${session?.provider?.toUpperCase()}_KEYCLOAK_ISSUER`],
    keycloakClientId: process.env[`${session?.provider?.toUpperCase()}_KEYCLOAK_CLIENT_ID`],
    keycloakPostLogoutRedirectUri: process.env[`${session?.provider?.toUpperCase()}_KEYCLOAK_POST_LOGOUT_REDIRECT_URI`],
  };

  return (
    <html lang={locale}>
      <body className={inter.className}>
        <EnvironmentWrapper environment={environment}>
          <SessionLayout session={session}>
            <ClientLayout session={session}>{children}</ClientLayout>
          </SessionLayout>
        </EnvironmentWrapper>
      </body>
    </html>
  );
}
