import { ChangeEventHandler, MouseEventHandler } from "react";

export type Session = {
  user: { name: string; email: string; image: string | undefined };
  token: string;
  error?: string;
  isManager: boolean;
  roles: string[];
  expires: string;
};

export interface IModalProps {
  isOpen: boolean;
  handleClose: () => void;
}

export type OnChange = ChangeEventHandler<HTMLInputElement>;
export type OnClickButton = MouseEventHandler<HTMLButtonElement>;
