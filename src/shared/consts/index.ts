import { ITimeOption } from "@/features/quiz/components/QuizzPage/QuizzView/SlideContainer/EditSlideQuestion/types";
import { IQuestionInputs } from "@/features/quiz/providers/CurrentSlideProvider/types";
import { IQuestion } from "@/shared/types/model/IQuestion.model";

export const METATITLE: string = "FlashQuizz";
export const BASE_URL = process.env.NEXT_PUBLIC_API_SERVER;

export const timeOptions: ITimeOption[] = [
  { value: 20, i18nKey: "flashquizz.slide.question.timer.twenty" },
  { value: 30, i18nKey: "flashquizz.slide.question.timer.thirty" },
  { value: 60, i18nKey: "flashquizz.slide.question.timer.sixty" },
  { value: -1, i18nKey: "flashquizz.slide.question.timer.disable" },
];

export const TITLE: keyof IQuestion = "title";
export const TYPE: keyof IQuestion = "type";
export const TIME: keyof IQuestion = "time";
export const POLL: keyof IQuestion = "poll";
export const SCOREABLE: keyof IQuestion = "scoreable";
export const QUESTION_TEXT: keyof IQuestion = "questionText";
export const CHOICES: keyof IQuestion = "choices";
export const DELETE_MEDIA = "deleteMedia";
export const MEDIA_FILE: keyof IQuestion = "mediaFile";
export const MEDIA_TYPE: keyof IQuestion = "mediaType";
export const EXISTING_MEDIA: string = "existingMedia";
export const FILE: keyof IQuestionInputs = "file";

// Valeurs par défaut
export const DEFAULT_TITLE = "";
export const DEFAULT_TIME = 30;
export const DEFAULT_POLL = false;
export const DEFAULT_SCOREABLE = true;
export const DEFAULT_QUESTION_TEXT = "";

//Limit
export const MAX_LENGTH_QUESTION: number = 140;
export const MAX_CHOICES_LENGTH: number = 8;
export const MIN_CHOICES_LENGTH: number = 2;

export const ONE = 1;

export const BAR_COLORS = ["#1ABC9C", "#2ECC71", "#3498DB", "#9B59B6", "#F1C40F", "#E67E22", "#E74C3C", "#34495E"];

export const MAX_LINES_QUESTION_TEXT = 17;
export const MAX_CHARACTERS_PER_LINE = 95;

export const PRIVATE_ROUTES = ["/quiz"];

export const ANONYMOUS = "Anonymous";
