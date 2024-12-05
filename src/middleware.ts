import { LiteralUnion } from "next-auth/react";
import { withAuthProvider } from "./middlewares/withAuthorization";
import { BuiltInProviderType, RedirectableProviderType } from "next-auth/providers/index";

export const getProviders = () => process.env.NEXTAUTH_PROVIDERS?.split(',');

export default withAuthProvider(getProviders()  as LiteralUnion<RedirectableProviderType | BuiltInProviderType>[]);

export const config = {
  matcher: ["/"],
};
