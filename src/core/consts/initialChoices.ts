import { t } from "@/i18n";
import { IChoice } from "@/types/model/Choice.model";

const translatedDefaultChoice = t("flashquizz.slide.choice.default");

export const defaultMultipleChoices = [
  { id: Date.now(), title: `${translatedDefaultChoice} 1`, isCorrect: false },
  { id: Date.now() + 1, title: `${translatedDefaultChoice} 2`, isCorrect: false },
];

export const defaultUniqueChoices = [
  { id: Date.now() + 2, title: `${translatedDefaultChoice} 1`, isCorrect: true },
  { id: Date.now() + 3, title: `${translatedDefaultChoice} 2`, isCorrect: false },
];
export const defaultBooleanChoices = [
  { id: Date.now() + 4, title: t("flashquizz.slide.choice.true"), isCorrect: true },
  { id: Date.now() + 5, title: t("flashquizz.slide.choice.false"), isCorrect: false },
];
export const defaultPresentationChoices: IChoice[] = [];
