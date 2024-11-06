import { FC } from "react";
import { TabItem, TabsProps } from "./types";
import { Box } from "@mui/material";
import { TabsWrapper, TabWrapper } from "./style";

export const Tabs: FC<TabsProps> = ({ tabs = [] }) => {
  return (
    <TabsWrapper>
      {tabs.map((tab: TabItem, index: number) => (
        <TabWrapper onClick={tab.fn}>
          {tab.icon}
          <Box component="span">
            {tab.name}
          </Box>
        </TabWrapper>
      ))}
    </TabsWrapper>
  )
}