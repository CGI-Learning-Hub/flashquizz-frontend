import type { Viewport } from "next";
import { getServerSession } from "next-auth";
import { ReactNode } from "react";
import "react-toastify/dist/ReactToastify.css";

import { authOptions } from "@/auth.config";
import ClientLayoutDynamic from "@/shared/layouts/ClientLayoutDynamic";
import { SessionLayout } from "@/shared/layouts/SessionLayout";
import { EnvironmentWrapper } from "@/shared/providers/EnvironmentProvider/EnvironmentWrapper";
import { IEnvironment } from "@/shared/providers/EnvironmentProvider/types";
import "@/shared/styles/globals.css";
import { Session } from "@/shared/types/session";
import { Theme } from "@/shared/types/theme";
import { getPlatformInfos } from "@/shared/utils/getPlatformInfos";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <AsyncLayoutData>{children}</AsyncLayoutData>
      </body>
    </html>
  );
}

async function AsyncLayoutData({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const session: Session | null = await getServerSession(authOptions);
  const { logo, headerColor, theme, logoutURL } = await getPlatformInfos();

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
    <EnvironmentWrapper environment={environment}>
      <SessionLayout session={session}>
        <ClientLayoutDynamic session={session}>{children}</ClientLayoutDynamic>
      </SessionLayout>
    </EnvironmentWrapper>
  );
}
