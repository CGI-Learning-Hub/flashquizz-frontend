import { Props as CircleTimerProps } from "react-countdown-circle-timer";

import { IQuestion } from "@/types/model/IQuestion.model";

export type QuestionTimerProps = Omit<CircleTimerProps, "duration" | "colors" | "colorsTime"> & {
  question: IQuestion;
  fontSize: number | string;
  color?: string;
};
