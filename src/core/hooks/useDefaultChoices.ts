import { useTranslation } from "react-i18next";

import { IChoice } from "@/types/model/Choice.model";

export const useDefaultChoices = () => {
  const { t } = useTranslation();

  const translatedDefaultChoice = t("flashquizz.slide.choice.default");

  const defaultMultipleChoices = [
    { id: Date.now(), title: `${translatedDefaultChoice} 1`, isCorrect: false },
    { id: Date.now() + 1, title: `${translatedDefaultChoice} 2`, isCorrect: false },
  ];

  const defaultUniqueChoices = [
    { id: Date.now() + 2, title: `${translatedDefaultChoice} 1`, isCorrect: true },
    { id: Date.now() + 3, title: `${translatedDefaultChoice} 2`, isCorrect: false },
  ];

  const defaultBooleanChoices = [
    { id: Date.now() + 4, title: t("flashquizz.slide.choice.true"), isCorrect: true },
    { id: Date.now() + 5, title: t("flashquizz.slide.choice.false"), isCorrect: false },
  ];

  const defaultPresentationChoices: IChoice[] = [];

  return { defaultMultipleChoices, defaultUniqueChoices, defaultBooleanChoices, defaultPresentationChoices };
};
