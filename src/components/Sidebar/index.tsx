import CloseIcon from "@mui/icons-material/Close";
import { Box, Drawer, IconButton } from "@mui/material";
import React, { FC } from "react";

import { TabNameStyle, TabWrapper } from "@/components/Tabs/style";
import { TabItem } from "@/components/Tabs/types";
import { flexEndBoxStyle } from "@/core/style/boxStyles";
import { useTabs } from "@/hooks/useTabs";

import { SidebarStyle } from "./style";
import { SidebarProps } from "./types";

export const Sidebar: FC<SidebarProps> = ({ open, onClose, tabs }) => {
  const { selectedTab, handleTab } = useTabs();

  return (
    <Drawer anchor="left" open={open} onClose={onClose}>
      <Box sx={SidebarStyle}>
        <Box sx={flexEndBoxStyle}>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        {tabs.map((tab: TabItem, index: number) => (
          <TabWrapper
            key={`tab-wrapper-${index}`}
            onClick={() => {
              handleTab(tab.name);
              onClose();
            }}
            isSelected={selectedTab === tab.name}>
            {tab.icon}
            <Box component="span" sx={TabNameStyle}>
              {tab.name}
            </Box>
          </TabWrapper>
        ))}
      </Box>
    </Drawer>
  );
};
