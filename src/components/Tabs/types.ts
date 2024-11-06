import React from "react";

export interface TabsProps {
  tabs: TabItem[];
}

export interface TabItem {
  name: string;
  fn: () => void;
  icon: React.ReactNode;
}