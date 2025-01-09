import Bin from "@mui/icons-material/DeleteForever";
import QuizIcon from "@mui/icons-material/Quiz";
import React, { FC, createContext, useContext, useMemo, useState } from "react";

import { TabItem, TabsContextType, TabsProviderProps } from "./types";

const TabsContext = createContext<TabsContextType | null>(null);

export const useTabsProvider = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("useTabs must be used within a TabsProvider");
  }
  return context;
};

const tabs: TabItem[] = [
  {
    name: "flashquizz.home.tabs.myquizz",
    icon: <QuizIcon />,
  },
  {
    name: "flashquizz.home.tabs.bin",
    icon: <Bin />,
  },
];

export const TabsProvider: FC<TabsProviderProps> = ({ children }) => {
  const [selectedTab, setSelectedTab] = useState<TabItem>(tabs[0]);

  const handleTab = (tab: TabItem) => {
    setSelectedTab(tab);
  };

  const value = useMemo<TabsContextType>(
    () => ({
      selectedTab,
      handleTab,
      tabs,
    }),
    [selectedTab],
  );

  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
};
