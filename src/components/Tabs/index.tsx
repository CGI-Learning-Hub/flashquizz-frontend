import { Box, Typography } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import { TabItem } from "@/providers/TabsProvider/types";

import { TabNameStyle, TabWrapper, TabsWrapperStyle } from "./style";
import { TabsProps } from "./types";

export const Tabs: FC<TabsProps> = () => {
  const { t } = useTranslation();
  const { selectedTab, handleTab, tabs } = useTabsProvider();
  const { refreshSearch } = useQuizzProvider();

  const handleChangeTab = (tab: TabItem) => {
    handleTab(tab);
    refreshSearch();
  };

  return (
    <Box sx={TabsWrapperStyle}>
      {tabs.map((tab: TabItem, index) => (
        <TabWrapper
          key={`tab-wrapper-${index}`}
          onClick={() => handleChangeTab(tab)}
          isSelected={selectedTab.name === tab.name}>
          {tab.icon}
          <Typography sx={TabNameStyle} className={"tab-name"}>
            {t(tab.name)}
          </Typography>
        </TabWrapper>
      ))}
    </Box>
  );
};
