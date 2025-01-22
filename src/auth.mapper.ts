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
