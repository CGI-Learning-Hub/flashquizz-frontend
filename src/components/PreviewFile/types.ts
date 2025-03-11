import { Question } from "@/types/model/Question.model";

export interface PreviewFileProps {
  question: Question | null;
  previewUrl: string | null;
  onReset: () => void;
}
