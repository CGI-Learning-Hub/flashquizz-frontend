import { Question } from "@/types/model/Question.model";

export interface PreviewFileProps {
  question: Question;
  handleReset?: () => void;
  isIntoSlidePreview?: boolean;
}

export type StyledMediaFileProps = {
  isAudio: boolean;
};

export type StyledAudioProps = {
  isIntoPreview: boolean;
  isClickable: boolean;
};
