import { ActionBar } from "@cgi-learning-hub/ui";
import { FC } from "react";
import { useTranslation } from "react-i18next";

import { IQuizzActionBarProps } from "./types";

export const QuizzActionBar: FC<IQuizzActionBarProps> = ({ selectedTab, selectedQuizzes, actions }) => {
  const { t } = useTranslation();

  const getLeftActions = () => {
    if (selectedTab.name === "flashquizz.home.tabs.myquizz") {
      const baseActions = [
        { label: t("flashquizz.duplicate"), action: actions.duplicate },
        { label: t("flashquizz.delete"), action: actions.moveTrash },
      ];

      if (selectedQuizzes.length === 1) {
        return [
          { label: t("flashquizz.open"), action: actions.open },
          { label: t("flashquizz.property"), action: actions.edit },
          ...baseActions,
        ];
      }

      return baseActions;
    }

    if (selectedTab.name === "flashquizz.home.tabs.bin") {
      return [
        { label: t("flashquizz.restore"), action: actions.restore },
        { label: t("flashquizz.delete"), action: actions.deleteQuizz },
      ];
    }

    return [];
  };

  return <ActionBar leftActions={getLeftActions()} rightActions={[]} />;
};
