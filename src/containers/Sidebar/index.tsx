import { Box, Drawer, IconButton } from "@cgi-learning-hub/ui";
import CloseIcon from "@mui/icons-material/Close";
import React, { FC } from "react";
import { useTranslation } from "react-i18next";

import { TabNameStyle, TabWrapper } from "@/components/Tabs/style";
import { flexEndBoxStyle } from "@/core/style/boxStyles";
import { useTabsProvider } from "@/providers/TabsProvider";
import { TabItem } from "@/providers/TabsProvider/types";

import { SidebarStyle } from "./style";
import { SidebarProps } from "./types";

export const Sidebar: FC<SidebarProps> = ({ open, onClose }) => {
  const { t } = useTranslation();
  const { selectedTab, handleTab, tabs } = useTabsProvider();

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
              handleTab(tab);
              onClose();
            }}
            isSelected={selectedTab.name === tab.name}>
            {tab.icon}
            <Box component="span" sx={TabNameStyle}>
              {t(tab.name)}
            </Box>
          </TabWrapper>
        ))}
      </Box>
    </Drawer>
  );
};
