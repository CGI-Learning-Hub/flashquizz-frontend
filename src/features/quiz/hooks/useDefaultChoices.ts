import { useTranslation } from "react-i18next";

import { IChoice } from "@/shared/types/model/IChoice.model";

export const useDefaultChoices = () => {
  const { t } = useTranslation();

  const defaultMultipleChoices: IChoice[] = [
    { id: Date.now(), title: `${t("flashquizz.slide.choice.default")} 1`, isCorrect: true },
    { id: Date.now() + 1, title: `${t("flashquizz.slide.choice.default")} 2`, isCorrect: false },
  ];

  const defaultUniqueChoices: IChoice[] = [
    { id: Date.now() + 2, title: `${t("flashquizz.slide.choice.default")} 1`, isCorrect: true },
    { id: Date.now() + 3, title: `${t("flashquizz.slide.choice.default")} 2`, isCorrect: false },
  ];

  const defaultBooleanChoices: IChoice[] = [
    { id: Date.now() + 4, title: t("flashquizz.slide.choice.true"), isCorrect: true },
    { id: Date.now() + 5, title: t("flashquizz.slide.choice.false"), isCorrect: false },
  ];

  const defaultPresentationChoices: IChoice[] = [];

  return { defaultMultipleChoices, defaultUniqueChoices, defaultBooleanChoices, defaultPresentationChoices };
};
