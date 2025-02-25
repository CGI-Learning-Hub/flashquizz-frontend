import { TimeOption } from "@/components/slides/SlideQuestion/types";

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
