import { Box } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { useTabsProvider } from "@/features/quiz/providers/TabsProvider";
import { ITabItem } from "@/features/quiz/providers/TabsProvider/types";

import { TabNameStyle, TabWrapper } from "./style";
import { IListTabsProps } from "./types";

export const ListTabs: FC<IListTabsProps> = ({ onClose }) => {
  const { t } = useTranslation();
  const { selectedTab, handleTab, tabs } = useTabsProvider();
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, index: number) => {
    if (event.key === "Enter" || event.key === " ") {
      handleTab(tabs[index]);
    }
  };
  return (
    <>
      {tabs.map((tab: ITabItem, index: number) => (
        <TabWrapper
          key={crypto.randomUUID()}
          onClick={() => {
            handleTab(tab);
            onClose();
          }}
          onKeyDown={event => {
            handleKeyDown(event, index);
          }}
          isSelected={selectedTab.name === tab.name}
          tabIndex={0}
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
