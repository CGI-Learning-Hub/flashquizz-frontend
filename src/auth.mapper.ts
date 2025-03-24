import { NextRequest } from "next/server";

export const getResolveProvider = (host: string): string | null => {
  switch (host) {
    case "localhost:3000":
      return "localhost";
    case "localdev:3000":
      return "localdev";
    default:
      return getHostResolver(host);
  }
};

export const getHostResolver = (host: string): string => {
  return host.split(".")[0].replace(/[-_]/g, "");
};

export const getHost = (req: NextRequest): string => {
  return (
    process.env[`${getResolveProvider(req.headers.get("host") ?? "")?.toUpperCase() ?? ""}_URL`] ??
    req.headers?.get("x-forwarded-host") ??
    "http://localhost:3000"
  );
};
