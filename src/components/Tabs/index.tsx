import { FC, useEffect } from "react";
import { TabItem, TabsProps } from "./types";
import { Box } from "@mui/material";
import { TabNameStyle, TabsWrapper, TabWrapper } from "./style";
import { useTabs } from "@/hooks/useTabs";

export const Tabs: FC<TabsProps> = ({ tabs = [] }) => {
  const { selectedTab, handleTab } = useTabs();

  return (
    <TabsWrapper>
      {tabs.map((tab: TabItem, index: number) => (
        <TabWrapper
          key={`tab-wrapper-${index}`}
          onClick={() => handleTab(tab.name)}
          isSelected={selectedTab === tab.name}
        >
          {tab.icon}
          <Box 
            component="span"
            sx={TabNameStyle}
          >
            {tab.name}
          </Box>
        </TabWrapper>
      ))}
    </TabsWrapper>
  )
}