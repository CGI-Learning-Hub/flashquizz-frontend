import NextAuth from "next-auth";

import { authOptions } from "@/auth.config";
import { NextRequest } from "next/server";
import { getHost } from "@/auth.mapper";

interface RouteHandlerContext {
  params: { nextauth: string[] }
}

// NextAuth from next-auth only returns 'any' so we bypass it
/* eslint-disable @typescript-eslint/no-unsafe-return */
async function auth(req: NextRequest, context: RouteHandlerContext) {
  process.env.NEXTAUTH_URL = `${getHost(req)}`;
  return await NextAuth(req, context, authOptions);
}

export { auth as GET, auth as POST };