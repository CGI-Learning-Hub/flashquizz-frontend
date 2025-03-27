import { TimeOption } from "@/components/slides/EditSlideQuestion/types";

export const METATITLE: string = "FlashQuizz";
export const IMAGE_NOUVELLE_AQUITAINE: string = "images/logo_CRNA.png";
export const IMAGE_LYCEE_CONNECTE: string = "images/Lycee-connecte-1024x260-removebg-preview 1.png";
export const IMAGE_FLAG_OF_EUROPE: string = "images/Flag_of_Europe 1.png";

export const timeOptions: TimeOption[] = [
  { value: 20, i18nKey: "flashquizz.slide.question.timer.twenty" },
  { value: 30, i18nKey: "flashquizz.slide.question.timer.thirty" },
  { value: 60, i18nKey: "flashquizz.slide.question.timer.sixty" },
  { value: -1, i18nKey: "flashquizz.slide.question.timer.disable" },
];

export const FIELD_TITLE: string = "title";
export const FIELD_QUESTION_TYPE: string = "type";
export const FIELD_ORDER_NUM: string = "orderNum";
export const FIELD_TIME: string = "time";
export const FIELD_POLL: string = "poll";
export const FIELD_POINTS: string = "points";
export const FIELD_QUESTION_TEXT: string = "questionText";
export const FIELD_CHOICES: string = "choices";
export const FIELD_DELETE_MEDIA_FILE: string = "deleteMediaFile";
export const FIELD_MEDIA_FILE: string = "mediaFile";

// Valeurs par défaut
export const DEFAULT_TIME: string = "30";
export const DEFAULT_TRUE: string = "true";
export const DEFAULT_FALSE: string = "false";

//Limit
export const MAX_CHARACTERS_QUESTION_TEXT: number = 1700;
export const MAX_LENGTH_QUESTION: number = 140;

export const ONE = 1;
