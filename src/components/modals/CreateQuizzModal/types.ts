import { Quizz } from "@/types/model/Quizz.model";

export interface CreateQuizzModalProps {
  quizz?: Quizz;
  open: boolean;
  onClose: () => void;
  onSubmit: () => void;
}

export interface CustomSelectProps {
  isDisabled: boolean;
}
