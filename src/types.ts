import { ChangeEventHandler, MouseEventHandler } from "react";

export type Session = {
  user: { name: string; email: string; image: string | undefined; id: string };
  token: string;
  error?: string;
  isManager: boolean;
  roles: string[];
  expires: string;
  provider?: string;
};

export interface IModalProps {
  isOpen: boolean;
  handleClose: () => void;
}

export interface IPageProps {
  params: {
    code: string;
  };
}

export type OnChange = ChangeEventHandler<HTMLInputElement>;
export type OnClickButton = MouseEventHandler<HTMLButtonElement>;
