import { IQuestion } from "@/types/model/Question.model";

export interface IPreviewFileProps {
  question: IQuestion;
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
