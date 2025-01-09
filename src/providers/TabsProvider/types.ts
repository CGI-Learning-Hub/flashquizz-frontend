import { ReactNode } from "react";

export interface TabsContextType {
  selectedTab: TabItem;
  handleTab: (tab: TabItem) => void;
  tabs: TabItem[];
}

export interface TabsProviderProps {
  children: ReactNode;
}

export interface TabItem {
  name: string;
  icon: React.ReactNode;
}
