import { getServerSession } from "next-auth";
import { Inter } from "next/font/google";
import { headers } from "next/headers";
import { ReactNode } from "react";

import { authOptions } from "@/auth.config";
import { Theme } from "@/core/types";
import { ClientLayout } from "@/layouts/ClientLayout";
import { EnvironmentWrapper } from "@/providers/EnvironmentProvider/EnvironmentWrapper";
import { IEnvironment } from "@/providers/EnvironmentProvider/types";
import { GameProvider } from "@/providers/GameProvider";
import { Session } from "@/types";
import { getPlatformInfos } from "@/utils/getPlatformInfos";

const inter = Inter({ subsets: ["latin"] });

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
    transitionTime: process.env.NEXT_PUBLIC_TRANSITION_TIME ?? "5",
    countdownPlayer: process.env.NEXT_PUBLIC_COUNTDOWN_PLAYER ?? "3",
    logo,
    headerColor,
    logoutURL,
  };

  if (!session) {
    return (
      <html lang={locale}>
        <body className={inter.className}>
          <p>Non authentifié</p>
        </body>
      </html>
    );
  }

  return (
    <html>
      <body>
        {/* ce provider est mis ici provisoirement pour tester la game */}
        <GameProvider>
          <EnvironmentWrapper environment={environment}>
            <ClientLayout session={session}>{children}</ClientLayout>
          </EnvironmentWrapper>
        </GameProvider>
      </body>
    </html>
  );
}
