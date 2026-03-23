import { QuestionType } from "@/core/enum/questionType";
import { IChoice } from "@/types/model/IChoice.model";

export interface IAnswerSelectorProps {
  choices: IChoice[];
  questionType: QuestionType;
  selectedChoiceIds: number[];
  onChoiceClick: (id: number) => void;
  handleValidate: () => void;
  isValidated: boolean;
  wordCloudInputValue?: string;
  onWordCloudInputChange?: (value: string) => void;
  wordCloudRemainingWords?: number | null;
}
