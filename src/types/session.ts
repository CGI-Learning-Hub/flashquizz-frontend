export type Session = {
  user: { name: string; email: string; image: string | undefined; id: string };
  token: string;
  error?: string;
  isManager: boolean;
  roles: string[];
  expires: string;
  provider?: string;
};
