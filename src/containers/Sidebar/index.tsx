import { Box, Drawer, IconButton } from "@cgi-learning-hub/ui";
import CloseIcon from "@mui/icons-material/Close";
import React, { FC, useEffect, useRef } from "react";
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
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // accessibility
  useEffect(() => {
    if (open && closeButtonRef.current) {
      closeButtonRef.current.focus();
    }
  }, [open]);

  const sidebarHandleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      onClose();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      handleTab(tabs[index]);
    }
  };

  return (
    <Drawer anchor="left" open={open} onClose={onClose} onKeyDown={sidebarHandleKeyDown}>
      <Box sx={SidebarStyle} role="navigation" aria-label={t("Sidebar Navigation")}>
        <Box sx={flexEndBoxStyle}>
          <IconButton onClick={onClose} aria-label={t("Close sidebar")} ref={closeButtonRef}>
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
            onKeyDown={event => handleKeyDown(event, index)}
            isSelected={selectedTab.name === tab.name}
            tabIndex={0}
            role="link"
            aria-current={selectedTab.name === tab.name ? "page" : undefined}>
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
