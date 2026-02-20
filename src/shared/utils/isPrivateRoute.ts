import { PRIVATE_ROUTES } from "@/shared/consts";

export const isPrivateRoute = (pathname: string): boolean => {
  return PRIVATE_ROUTES.some(route => pathname.startsWith(route));
};
