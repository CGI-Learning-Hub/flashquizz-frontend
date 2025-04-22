import { Box, Typography } from "@cgi-learning-hub/ui";
import { FC, KeyboardEvent } from "react";
import { useTranslation } from "react-i18next";

import { useQuizzProvider } from "@/providers/QuizzProvider";
import { useTabsProvider } from "@/providers/TabsProvider";
import { ITabItem } from "@/providers/TabsProvider/types";

import { TabNameStyle, TabWrapper, TabsWrapperStyle } from "./style";

export const Tabs: FC = () => {
  const { t } = useTranslation();
  const { selectedTab, handleTab, tabs } = useTabsProvider();
  const { resetSearch } = useQuizzProvider();

  const handleChangeTab = (tab: ITabItem) => {
    resetSearch();
    handleTab(tab);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      handleChangeTab(tabs[index]);
    }
  };

  return (
    <Box sx={TabsWrapperStyle} role="tablist" aria-label={t("Tabs Navigation")}>
      {tabs.map((tab: ITabItem, index) => (
        <TabWrapper
          key={`tab-wrapper-${index}`}
          onClick={() => {
            handleChangeTab(tab);
          }}
          onKeyDown={event => {
            handleKeyDown(event, index);
          }}
          isSelected={selectedTab.name === tab.name}
          role="tab"
          tabIndex={0}
          aria-selected={selectedTab.name === tab.name}
          aria-controls={`tabpanel-${index}`}
          id={`tab-${index}`}>
          {tab.icon}
          <Typography sx={TabNameStyle} className={"tab-name"}>
            {t(tab.name)}
          </Typography>
        </TabWrapper>
      ))}
    </Box>
  );
};
