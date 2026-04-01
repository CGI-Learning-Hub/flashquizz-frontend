import { ITimeOption } from "@/components/slides/EditSlideQuestion/types";
import { IQuestionInputs } from "@/providers/CurrentSlideProvider/types";
import { IQuestion } from "@/types/model/IQuestion.model";
import { ITemplateQuizzResponse } from "@/types/response/TemplateQuizzResponse";

export const METATITLE: string = "FlashQuizz";
export const BASE_URL = process.env.NEXT_PUBLIC_API_SERVER;
export const IMAGE_NOUVELLE_AQUITAINE: string = "images/logo_CRNA.png";
export const IMAGE_LYCEE_CONNECTE: string = "images/Lycee-connecte-1024x260-removebg-preview 1.png";
export const IMAGE_FLAG_OF_EUROPE: string = "images/Flag_of_Europe 1.png";

export const timeOptions: ITimeOption[] = [
  { value: 20, i18nKey: "flashquizz.slide.question.timer.twenty" },
  { value: 30, i18nKey: "flashquizz.slide.question.timer.thirty" },
  { value: 60, i18nKey: "flashquizz.slide.question.timer.sixty" },
  { value: -1, i18nKey: "flashquizz.slide.question.timer.disable" },
];

export const TITLE: keyof IQuestion = "title";
export const TYPE: keyof IQuestion = "type";
export const ORDER_NUM: string = "orderNum";
export const TIME: keyof IQuestion = "time";
export const POLL: keyof IQuestion = "poll";
export const COLOR_PALETTE: keyof IQuestion = "colorPalette";
export const MAX_WORDS: keyof IQuestion = "maxWords";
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
export const DEFAULT_COLOR_PALETTE = "PALETTE_1";
export const DEFAULT_MAX_WORDS = 1;

//Limit
export const MAX_CHARACTERS_QUESTION_TEXT: number = 1700;
export const MAX_LENGTH_QUESTION: number = 140;
export const MAX_CHOICES_LENGTH: number = 8;
export const MIN_CHOICES_LENGTH: number = 2;

export const ONE = 1;
export const COUNTDOWN_BEFORE_ANSWERS = 5;

export const BAR_COLORS = ["#1ABC9C", "#2ECC71", "#3498DB", "#9B59B6", "#F1C40F", "#E67E22", "#E74C3C", "#34495E"];

export const MAX_LINES_QUESTION_TEXT = 17;
export const MAX_CHARACTERS_PER_LINE = 95;

export const PRIVATE_ROUTES = ["/quiz"];

export const MESSAGE = "message";
export const ANONYMOUS = "Anonymous";

export const rawWordCloudAnswersValue = [4, 2, 5, 3, 1, 5, 2, 3, 4, 1, 5, 2, 3, 10];

export const flashquizzWordCloudAnswers = rawWordCloudAnswersValue.map((value, index) => ({
  text: "Flashquizz" + "\u200B".repeat(index),
  value,
}));

export const BASIC_TEMPLATE: ITemplateQuizzResponse = {
  id: 0,
  description: "Modèle vide, repartez de 0.",
  quizz: {
    id: 0,
    title: "Basique",
    creationDate: new Date(),
    deleted: false,
    image: "",
    public: false,
    questions: 0,
  },
};
