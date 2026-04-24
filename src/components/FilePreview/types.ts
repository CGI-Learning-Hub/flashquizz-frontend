import { IQuestion } from "@/types/model/IQuestion.model";

export interface IPreviewFileProps {
  question: IQuestion;
  handleReset?: () => void;
  isIntoSlidePreview?: boolean;
  isFullsize?: boolean;
}

export type StyledMediaFileProps = {
  isAudio: boolean;
};

export type StyledAudioProps = {
  isIntoPreview: boolean;
  isClickable: boolean;
};
