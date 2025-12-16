export interface IGameLogoutModalProps {
  open: boolean;
  onClose: () => void;
  handleLogout: () => Promise<void>;
}
