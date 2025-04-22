import Bin from "@mui/icons-material/DeleteForever";
import QuizIcon from "@mui/icons-material/Quiz";
import { FC, createContext, useContext, useMemo, useState } from "react";

import { ITabItem, ITabsContextType, ITabsProviderProps } from "./types";

const TabsContext = createContext<ITabsContextType | null>(null);

export const useTabsProvider = () => {
  const context = useContext(TabsContext);
  if (!context) {
    throw new Error("useTabs must be used within a TabsProvider");
  }
  return context;
};

const tabs: ITabItem[] = [
  {
    name: "flashquizz.home.tabs.myquizz",
    icon: <QuizIcon />,
  },
  {
    name: "flashquizz.home.tabs.bin",
    icon: <Bin />,
  },
];

export const TabsProvider: FC<ITabsProviderProps> = ({ children }) => {
  const [selectedTab, setSelectedTab] = useState<ITabItem>(tabs[0]);

  const handleTab = (tab: ITabItem) => {
    setSelectedTab(tab);
  };

  const value = useMemo<ITabsContextType>(
    () => ({
      selectedTab,
      handleTab,
      tabs,
    }),
    [selectedTab],
  );

  return <TabsContext.Provider value={value}>{children}</TabsContext.Provider>;
};
