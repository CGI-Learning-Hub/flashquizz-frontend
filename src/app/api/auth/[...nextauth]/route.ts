import NextAuth from "next-auth";
import { NextRequest } from "next/server";

import { authOptions } from "@/auth.config";
import { getHost } from "@/auth.mapper";

interface IRouteHandlerContext {
  params: Promise<{ nextauth: string[] }>;
}

// NextAuth from next-auth only returns 'any' so we bypass it
/* eslint-disable @typescript-eslint/no-unsafe-return */
async function auth(req: NextRequest, context: IRouteHandlerContext) {
  process.env.NEXTAUTH_URL = getHost(req);
  return await NextAuth(req, context, authOptions);
}

export { auth as GET, auth as POST };
