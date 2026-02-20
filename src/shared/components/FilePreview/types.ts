import { IQuestion } from "@/shared/types/model/IQuestion.model";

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
