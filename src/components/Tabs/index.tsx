import { Box, Typography } from "@mui/material";
import { FC } from "react";

import { useTabs } from "@/hooks/useTabs";

import { TabNameStyle, TabWrapper, TabsWrapperStyle } from "./style";
import { TabItem, TabsProps } from "./types";

export const Tabs: FC<TabsProps> = ({ tabs = [] }) => {
  const { selectedTab, handleTab } = useTabs();

  return (
    <Box sx={TabsWrapperStyle}>
      {tabs.map((tab: TabItem, index) => (
        <TabWrapper
          key={`tab-wrapper-${index}`}
          onClick={() => handleTab(tab.name)}
          isSelected={selectedTab === tab.name}>
          {tab.icon}
          <Typography sx={TabNameStyle} className={"tab-name"}>
            {tab.name}
          </Typography>
        </TabWrapper>
      ))}
    </Box>
  );
};
