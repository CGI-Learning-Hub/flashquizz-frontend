import { ReactNode } from "react";
import { Inter } from "next/font/google";

import { ClientLayout } from "@/layouts/ClientLayout";
import { Session } from "@/types";
import { headers } from "next/headers";
import { getServerSession } from "next-auth";
import { authOptions } from "@/auth.config";

const inter = Inter({ subsets: ["latin"]})

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const headersList = headers();
  const locale = headersList.get("x-default-locale") ?? "fr";
  const session: Session | null = await getServerSession(authOptions);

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
        <ClientLayout session={session}>{children}</ClientLayout>
      </body>
    </html>
  );
}
