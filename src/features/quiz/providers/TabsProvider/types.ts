import { ReactNode } from "react";

export interface ITabsContextType {
  selectedTab: ITabItem;
  handleTab: (tab: ITabItem) => void;
  tabs: ITabItem[];
}

export interface ITabsProviderProps {
  children: ReactNode;
}

export interface ITabItem {
  name: string;
  icon: React.ReactNode;
}
