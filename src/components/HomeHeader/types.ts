export interface HomeHeaderProps {
  title: string;
  onMenuClick: () => void;
  onHandleClick: () => void;
  isVisibleButton: boolean;
  onActionClick: () => void;
  buttonText: string;
  icon1?: React.ReactNode;
  icon2?: React.ReactNode;
  padding: string;
}

export interface HomeHeaderWrapperProps {
  padding: string;
}
