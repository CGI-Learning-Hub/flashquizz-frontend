import { getServerSession } from "next-auth";
import { Inter } from "next/font/google";
import { headers } from "next/headers";
import { ReactNode } from "react";

import { authOptions } from "@/auth.config";
import { ClientLayout } from "@/layouts/ClientLayout";
import { Session } from "@/types";

const inter = Inter({ subsets: ["latin"] });

export default async function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const headersList = headers();
  const locale = headersList.get("x-default-locale") ?? "fr";
  const session: Session | null = await getServerSession(authOptions);
  const theme = process.env.NEXT_PUBLIC_THEME ?? "default";
  console.log(process.env.NEXT_PUBLIC_THEME);
  console.log(theme);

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
        <ClientLayout session={session} theme={theme}>
          {children}
        </ClientLayout>
      </body>
    </html>
  );
}
