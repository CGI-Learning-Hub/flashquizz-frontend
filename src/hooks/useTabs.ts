import { useState } from "react";
import { useTranslation } from "react-i18next";

export const useTabs = () => {
  const { t } = useTranslation();
  const [selectedTab, setSelectedTab] = useState<string>(t("flashquizz.home.tabs.myquizz"));

  const handleTab = (name: string) => {
    setSelectedTab(name);
  };

  return { selectedTab, handleTab };
};
