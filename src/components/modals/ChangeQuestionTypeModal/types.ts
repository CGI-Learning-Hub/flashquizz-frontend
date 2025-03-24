import { QUESTION_TYPE } from "@/core/enum/questionType";

export interface ChangeQuestionTypeModalProps {
  open: boolean;
  onClose: () => void;
  newType: QUESTION_TYPE | null;
}
