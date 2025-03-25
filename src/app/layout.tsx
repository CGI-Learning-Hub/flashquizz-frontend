import { getServerSession } from "next-auth";
import { Inter } from "next/font/google";
import { headers } from "next/headers";
import { ReactNode } from "react";

import { authOptions } from "@/auth.config";
import { Theme } from "@/core/types";
import { ClientLayout } from "@/layouts/ClientLayout";
import { EnvironmentWrapper } from "@/providers/EnvironmentProvider/EnvironmentWrapper";
import { Session } from "@/types";
import { getHeaderInfos } from "@/utils/getHeaderInfos";

const inter = Inter({ subsets: ["latin"] });

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const headersList = headers();
  const locale = headersList.get("x-default-locale") ?? "fr";
  const session: Session | null = await getServerSession(authOptions);
  const { logo, headerColor } = getHeaderInfos();

  const environment = {
    theme: (process.env.NEXT_PUBLIC_THEME ?? "default") as Theme,
    maxSizeFile: process.env.NEXT_PUBLIC_LIMIT_MAX_SIZE_FILE ?? "100000000",
    logo,
    headerColor,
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
        <EnvironmentWrapper environment={environment}>
          <ClientLayout session={session}>{children}</ClientLayout>
        </EnvironmentWrapper>
      </body>
    </html>
  );
}
