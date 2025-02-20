import { Box } from "@mui/material";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useTabsProvider } from "@/providers/TabsProvider";
import { TabItem } from "@/providers/TabsProvider/types";

import { TabNameStyle, TabWrapper } from "./style";
import { ListTabsProps } from "./types";

export const ListTabs: FC<ListTabsProps> = ({ onClose }) => {
  const { t } = useTranslation();
  const { selectedTab, handleTab, tabs } = useTabsProvider();
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      handleTab(tabs[index]);
    }
  };
  return (
    <>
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
    </>
  );
};
