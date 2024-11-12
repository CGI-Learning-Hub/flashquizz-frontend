import React from "react";

export interface TabsProps {
  tabs: TabItem[];
}

export interface TabWrapperProps {
  isSelected: boolean;
}

export interface TabItem {
  name: string;
  icon: React.ReactNode;
}
