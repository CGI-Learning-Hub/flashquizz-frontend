import { PRIVATE_ROUTES } from "@/core/consts/const";

export const isPrivateRoute = (pathname: string): boolean => {
  return PRIVATE_ROUTES.some(route => pathname.startsWith(route));
};
