import { TimeOption } from "@/components/slides/EditSlideQuestion/types";
import { QuestionInputs } from "@/providers/CurrentSlideProvider/types";
import { Question } from "@/types/model/Question.model";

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

export const TITLE: keyof Question = "title";
export const TYPE: keyof Question = "type";
export const ORDER_NUM: string = "orderNum";
export const TIME: keyof Question = "time";
export const POLL: keyof Question = "poll";
export const SCOREABLE: keyof Question = "scoreable";
export const QUESTION_TEXT: keyof Question = "questionText";
export const CHOICES: keyof Question = "choices";
export const DELETE_MEDIA = "deleteMedia";
export const MEDIA_FILE: keyof Question = "mediaFile";
export const MEDIA_TYPE: keyof Question = "mediaType";
export const EXISTING_MEDIA: string = "existingMedia";
export const FILE: keyof QuestionInputs = "file";

// Valeurs par défaut
export const DEFAULT_TIME: string = "30";

//Limit
export const MAX_CHARACTERS_QUESTION_TEXT: number = 1700;
export const MAX_LENGTH_QUESTION: number = 140;
export const MAX_CHOICES_LENGTH: number = 8;
export const MIN_CHOICES_LENGTH: number = 2;

export const ONE = 1;
export const COUNTDOWN_BEFORE_ANSWERS = 5;

export const BarColors = ["#1ABC9C", "#2ECC71", "#3498DB", "#9B59B6", "#F1C40F", "#E67E22", "#E74C3C", "#34495E"];
